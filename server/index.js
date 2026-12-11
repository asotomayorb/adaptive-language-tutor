import "./load-env.js";
import { createServer } from "node:http";
import { timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve, sep, extname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createAIProvider } from "./provider.js";
import { createTTSProvider } from "./tts-provider.js";

const MAX_BODY_BYTES = 32 * 1024;
const TUTOR_RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_TUTOR_REQUESTS_PER_WINDOW = 60;
const MAX_CONCURRENT_TUTOR_REQUESTS = 2;
const TTS_RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_TTS_REQUESTS_PER_WINDOW = 30;
const ROOT = resolve(fileURLToPath(new URL("../", import.meta.url)));
const PUBLIC_SRC_ROOT = resolve(ROOT, "src");
const PUBLIC_ASSET_EXTENSIONS = new Set([".js", ".css"]);
const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()"
};
const provider = createAIProvider();
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg"
};

async function serveStatic(pathname, response, request) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); }
  catch { return send(response, 400, { error: "Invalid URL path." }); }
  let filePath;
  let isAudio = false;
  if (decoded === "/" || decoded === "/index.html") {
    filePath = resolve(ROOT, "index.html");
  } else if (decoded.startsWith("/src/")) {
    filePath = resolve(ROOT, decoded.slice(1));
    if (!filePath.startsWith(PUBLIC_SRC_ROOT + sep) || !PUBLIC_ASSET_EXTENSIONS.has(extname(filePath))) {
      return send(response, 404, { error: "Not found." });
    }
  } else if (decoded.startsWith("/audio/")) {
    filePath = resolve(ROOT, decoded.slice(1));
    const publicAudioRoot = resolve(ROOT, "audio");
    if (!filePath.startsWith(publicAudioRoot + sep) || extname(filePath).toLowerCase() !== ".mp3") {
      return send(response, 404, { error: "Not found." });
    }
    isAudio = true;
  } else {
    return send(response, 404, { error: "Not found." });
  }
  try {
    const content = await readFile(filePath);
    const headers = {
      "content-type": MIME_TYPES[extname(filePath).toLowerCase()] || "application/octet-stream",
      "cache-control": isAudio ? "public, max-age=3600" : "no-cache",
      ...SECURITY_HEADERS
    };
    if (isAudio) {
      headers["accept-ranges"] = "bytes";
      const range = request?.headers?.range;
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        if (!match || (!match[1] && !match[2])) {
          response.writeHead(416, { ...headers, "content-range": `bytes */${content.length}` });
          return response.end();
        }
        let start = match[1] ? Number(match[1]) : Math.max(0, content.length - Number(match[2]));
        let end = match[2] && match[1] ? Number(match[2]) : content.length - 1;
        if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end < start || start >= content.length) {
          response.writeHead(416, { ...headers, "content-range": `bytes */${content.length}` });
          return response.end();
        }
        end = Math.min(end, content.length - 1);
        const chunk = content.subarray(start, end + 1);
        response.writeHead(206, {
          ...headers,
          "content-length": chunk.length,
          "content-range": `bytes ${start}-${end}/${content.length}`
        });
        return response.end(chunk);
      }
      headers["content-length"] = content.length;
    }
    response.writeHead(200, headers);
    response.end(content);
  } catch {
    send(response, 404, { error: "Not found." });
  }
}

function send(response, status, payload, extraHeaders = {}) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    ...SECURITY_HEADERS,
    ...extraHeaders
  });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  let raw = "";
  for await (const chunk of request) {
    raw += chunk;
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
      const error = new Error("Request body is too large.");
      error.status = 413;
      throw error;
    }
  }
  try { return JSON.parse(raw || "{}"); }
  catch {
    const error = new Error("Request body must be valid JSON.");
    error.status = 400;
    throw error;
  }
}

export function createAppServer(aiProvider = provider, ttsProvider = createTTSProvider()) {
  const tutorRequestTimes = [];
  const ttsRequestTimes = [];
  let activeTutorRequests = 0;

  return createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost");
    if (request.method === "GET" && url.pathname === "/api/health") {
      return send(response, 200, {
        status: "ok",
        ai: { configured: aiProvider.configured, provider: aiProvider.configured ? aiProvider.provider : null },
        tts: { configured: ttsProvider.configured, provider: ttsProvider.configured ? ttsProvider.provider : null }
      });
    }
    const previewPassword = process.env.PREVIEW_PASSWORD;
    if (previewPassword) {
      const authorization = request.headers.authorization || "";
      const encoded = authorization.startsWith("Basic ") ? authorization.slice(6) : "";
      let suppliedPassword = "";
      try {
        const credentials = Buffer.from(encoded, "base64").toString("utf8");
        const separator = credentials.indexOf(":");
        if (separator >= 0) suppliedPassword = credentials.slice(separator + 1);
      } catch {}
      const expected = Buffer.from(previewPassword);
      const supplied = Buffer.from(suppliedPassword);
      const authorized = expected.length === supplied.length && timingSafeEqual(expected, supplied);
      if (!authorized) {
        return send(response, 401, { error: "Preview access requires a password." }, { "www-authenticate": 'Basic realm="Language Tutor Preview", charset="UTF-8"' });
      }
    }
    if (request.method === "POST" && url.pathname === "/api/tts") {
      let input;
      try {
        input = await readJson(request);
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          return send(response, 400, { error: "A JSON object is required." });
        }
        if (typeof input.text !== "string" || !input.text.trim()) {
          return send(response, 400, { error: "text is required." });
        }
        if (input.text.length > 4000) {
          return send(response, 413, { error: "text is too long." });
        }
      } catch (error) {
        return send(response, error.status || 400, { error: error.message || "Invalid request." });
      }
      if (!ttsProvider.configured) {
        return send(response, 503, { error: "TTS provider is not configured on the server." });
      }
      const now = Date.now();
      while (ttsRequestTimes.length && now - ttsRequestTimes[0] >= TTS_RATE_WINDOW_MS) ttsRequestTimes.shift();
      if (ttsRequestTimes.length >= MAX_TTS_REQUESTS_PER_WINDOW) {
        const retryAfter = Math.max(1, Math.ceil((TTS_RATE_WINDOW_MS - (now - ttsRequestTimes[0])) / 1000));
        return send(response, 429, { error: "TTS request limit reached. Please try again later." }, { "retry-after": String(retryAfter) });
      }
      ttsRequestTimes.push(now);
      try {
        const audio = await ttsProvider.synthesize({
          text: input.text,
          locale: input.locale || "it-IT",
          voice: input.voice || "it-IT-IsabellaNeural"
        });
        response.writeHead(200, {
          "content-type": "audio/mpeg",
          "content-length": audio.length,
          "cache-control": "no-store",
          ...SECURITY_HEADERS
        });
        return response.end(audio);
      } catch (error) {
        return send(response, error.status || 502, {
          error: error.status === 400 || error.status === 413 ? error.message : "El servicio de pronunciación no está disponible temporalmente."
        });
      }
    }
    if (request.method === "POST" && url.pathname === "/api/tutor") {
      let input;
      try {
        input = await readJson(request);
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          return send(response, 400, { error: "A JSON object is required." });
        }
        if (typeof input.userMessage !== "string" || !input.userMessage.trim()) {
          return send(response, 400, { error: "userMessage is required." });
        }
        if (input.userMessage.length > 8000) {
          return send(response, 413, { error: "userMessage is too long." });
        }
      } catch (error) {
        return send(response, error.status || 400, { error: error.message || "Invalid request." });
      }
      if (!aiProvider.configured) {
        return send(response, 503, { error: "AI provider is not configured on the server." });
      }

      const now = Date.now();
      while (tutorRequestTimes.length && now - tutorRequestTimes[0] >= TUTOR_RATE_WINDOW_MS) {
        tutorRequestTimes.shift();
      }
      if (tutorRequestTimes.length >= MAX_TUTOR_REQUESTS_PER_WINDOW) {
        const retryAfter = Math.max(1, Math.ceil((TUTOR_RATE_WINDOW_MS - (now - tutorRequestTimes[0])) / 1000));
        return send(response, 429, { error: "Tutor request limit reached. Please try again later." }, { "retry-after": String(retryAfter) });
      }
      if (activeTutorRequests >= MAX_CONCURRENT_TUTOR_REQUESTS) {
        return send(response, 503, { error: "Tutor is busy. Please retry shortly." }, { "retry-after": "2" });
      }

      tutorRequestTimes.push(now);
      activeTutorRequests += 1;
      try {
        const result = await aiProvider.generateTutorTurn(input);
        return send(response, 200, result);
      } catch (error) {
        return send(response, 502, { error: "El tutor IA no está disponible temporalmente. Intenta nuevamente." });
      } finally {
        activeTutorRequests -= 1;
      }
    }
    if (request.method === "GET") return serveStatic(url.pathname, response, request);
    return send(response, 404, { error: "Not found." });
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 3000);
  const host = "0.0.0.0";
  createAppServer().listen(port, host, () => {
    console.log(`Adaptive Language Tutor listening on http://${host}:${port}`);
  });
}
