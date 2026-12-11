import { EdgeTTS } from "node-edge-tts";

const VOICES = Object.freeze({
  es: { voice: "es-CL-CatalinaNeural", lang: "es-CL" },
  it: { voice: "it-IT-ElsaNeural", lang: "it-IT" }
});

export async function synthesizeEdgeSpeech(text, locale) {
  const selected = VOICES[locale];
  if (!selected) throw new Error("Unsupported speech locale.");
  const tts = new EdgeTTS({
    ...selected,
    outputFormat: "audio-24khz-48kbitrate-mono-mp3",
    timeout: 15000
  });
  const chunks = [];
  for await (const chunk of tts.streamAudio(text)) {
    if (Buffer.isBuffer(chunk)) chunks.push(chunk);
  }
  const audio = Buffer.concat(chunks);
  if (!audio.length) throw new Error("The speech service returned no audio.");
  return audio;
}
