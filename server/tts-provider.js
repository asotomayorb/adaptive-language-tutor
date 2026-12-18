import { EdgeTTS } from "node-edge-tts";
import { SOURCE_LANGUAGE, TARGET_LANGUAGE } from "../src/core/language-pair.js";

const MAX_TEXT_LENGTH = 4000;
const MAX_AUDIO_BYTES = 8 * 1024 * 1024;
const LOCALE_VOICES = Object.freeze({
  [TARGET_LANGUAGE.locale]: {
    defaultVoice: TARGET_LANGUAGE.locale + "-IsabellaNeural",
    voices: new Set([TARGET_LANGUAGE.locale + "-IsabellaNeural", TARGET_LANGUAGE.locale + "-ElsaNeural"])
  },
  [SOURCE_LANGUAGE.locale]: {
    defaultVoice: SOURCE_LANGUAGE.locale + "-CatalinaNeural",
    voices: new Set([SOURCE_LANGUAGE.locale + "-CatalinaNeural"])
  }
});

export function createTTSProvider({
  env = process.env,
  EdgeTTSClass = EdgeTTS,
  logger = console
} = {}) {
  const provider = String(env.TTS_PROVIDER || "edge").toLowerCase();
  const configured = provider === "edge";

  return {
    provider,
    configured,
    async synthesize({ text, locale = TARGET_LANGUAGE.locale, voice } = {}) {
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
        timeout: 30000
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
        logger?.warn?.("[tts] Edge synthesis failed", {
          name: cause?.name || "Error",
          code: cause?.code || null,
          status: cause?.status || null
        });
        if (cause?.status === 502) throw cause;
        const error = new Error("Edge TTS request failed.");
        error.status = 502;
        throw error;
      }
      const audio = Buffer.concat(chunks);
      const hasId3Header = audio.length >= 3 && audio.subarray(0, 3).toString("ascii") === "ID3";
      const hasMpegFrame = audio.length >= 2 && audio[0] === 0xff && (audio[1] & 0xe0) === 0xe0;
      if (!audio.length || (!hasId3Header && !hasMpegFrame)) {
        logger?.warn?.("[tts] Edge returned an empty or invalid MP3 payload", { bytes: audio.length });
        const error = new Error("The speech service returned invalid MP3 audio.");
        error.status = 502;
        throw error;
      }
      return audio;
    }
  };
}
