const MAX_TEXT_LENGTH = 4000;
const ALLOWED_VOICES = new Set(["it-IT-IsabellaNeural", "it-IT-ElsaNeural"]);

function escapeXml(value) {
  return String(value).replace(/[<>&'"]/g, character => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;"
  })[character]);
}

export function createTTSProvider({
  env = process.env,
  fetchImpl = globalThis.fetch
} = {}) {
  const provider = String(env.TTS_PROVIDER || "disabled").toLowerCase();
  const key = String(env.AZURE_SPEECH_KEY || "").trim();
  const region = String(env.AZURE_SPEECH_REGION || "").trim();
  const configured = provider === "azure" && Boolean(key && region);

  return {
    provider,
    configured,
    async synthesize({ text, locale = "it-IT", voice = "it-IT-IsabellaNeural" } = {}) {
      if (!configured) throw new Error("TTS provider is not configured.");
      if (locale !== "it-IT") {
        const error = new Error("Unsupported TTS locale.");
        error.status = 400;
        throw error;
      }
      if (!ALLOWED_VOICES.has(voice)) {
        const error = new Error("Unsupported TTS voice.");
        error.status = 400;
        throw error;
      }
      if (typeof text !== "string" || !text.trim()) {
        const error = new Error("Text is required.");
        error.status = 400;
        throw error;
      }
      if (text.length > MAX_TEXT_LENGTH) {
        const error = new Error("Text is too long.");
        error.status = 413;
        throw error;
      }

      const ssml = `<speak version="1.0" xml:lang="it-IT"><voice name="${voice}">${escapeXml(text.trim())}</voice></speak>`;
      const response = await fetchImpl(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: "POST",
        headers: {
          "Ocp-Apim-Subscription-Key": key,
          "Content-Type": "application/ssml+xml",
          "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
          "User-Agent": "AdaptiveLanguageTutor"
        },
        body: ssml,
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok) {
        const error = new Error(`Azure Speech request failed (${response.status}).`);
        error.status = 502;
        throw error;
      }
      const audio = Buffer.from(await response.arrayBuffer());
      if (!audio.length || audio.length > 8 * 1024 * 1024) {
        const error = new Error("Invalid TTS audio response.");
        error.status = 502;
        throw error;
      }
      return audio;
    }
  };
}
