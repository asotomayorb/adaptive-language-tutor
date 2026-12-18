import assert from "node:assert/strict";
import { createTTSProvider } from "../server/tts-provider.js";

// Live provider check: validates the real Edge service, not a mocked stream.
const startedAt = Date.now();
const provider = createTTSProvider();
const audio = await provider.synthesize({
  text: "Buongiorno. Mi chiamo Anna. Ho vent'anni.",
  locale: "it-IT",
  voice: "it-IT-IsabellaNeural"
});

assert.ok(Buffer.isBuffer(audio), "Edge TTS must return a Buffer");
assert.ok(audio.length > 1000, "Edge TTS must return a non-empty MP3 payload");
const id3 = audio.subarray(0, 3).toString("ascii") === "ID3";
const mpeg = audio.length >= 2 && audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0;
assert.ok(id3 || mpeg, "Edge TTS response must have an MP3 signature");

console.log(JSON.stringify({
  status: "passed",
  provider: "node-edge-tts",
  voice: "it-IT-IsabellaNeural",
  format: "audio/mpeg",
  bytes: audio.length,
  elapsedMs: Date.now() - startedAt
}, null, 2));
