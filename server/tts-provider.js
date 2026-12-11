import { EdgeTTS } from "node-edge-tts";

const MAX_TEXT_LENGTH = 4000;
const MAX_AUDIO_BYTES = 8 * 1024 * 1024;
const LOCALE_VOICES = Object.freeze({
  "it-IT": { defaultVoice: "it-IT-IsabellaNeural", voices: new Set(["it-IT-IsabellaNeural", "it-IT-ElsaNeural"]) },
  "es-CL": { defaultVoice: "es-CL-CatalinaNeural", voices: new Set(["es-CL-CatalinaNeural"]) }
});

export function createTTSProvider({
  env = process.env,
  EdgeTTSClass = EdgeTTS
} = {}) {
  const provider = String(env.TTS_PROVIDER || "edge").toLowerCase();
  const configured = provider === "edge";

  return {
    provider,
    configured,
    async synthesize({ text, locale = "it-IT", voice } = {}) {
      if (!configured) throw new Error("TTS provider is not configured.");
      const localeConfig = LOCALE_VOICES[locale];
      if (!localeConfig) {
        const error = new Error("Unsupported TTS locale.");
        error.status = 400;
        throw error;
      }
      const selectedVoice = voice || localeConfig.defaultVoice;
      if (!localeConfig.voices.has(selectedVoice)) {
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

      const tts = new EdgeTTSClass({
        voice: selectedVoice,
        lang: locale,
        outputFormat: "audio-24khz-48kbitrate-mono-mp3",
        timeout: 15000
      });
      const chunks = [];
      let audioBytes = 0;
      try {
        for await (const chunk of tts.streamAudio(text.trim())) {
          if (!Buffer.isBuffer(chunk)) continue;
          audioBytes += chunk.length;
          if (audioBytes > MAX_AUDIO_BYTES) {
            const error = new Error("TTS audio response is too large.");
            error.status = 502;
            throw error;
          }
          chunks.push(chunk);
        }
      } catch (cause) {
        if (cause?.status === 502) throw cause;
        const error = new Error("Edge TTS request failed.");
        error.status = 502;
        throw error;
      }
      const audio = Buffer.concat(chunks);
      if (!audio.length) {
        const error = new Error("The speech service returned no audio.");
        error.status = 502;
        throw error;
      }
      return audio;
    }
  };
}
