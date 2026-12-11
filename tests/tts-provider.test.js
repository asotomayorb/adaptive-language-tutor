import test from "node:test";
import assert from "node:assert/strict";
import { createTTSProvider } from "../server/tts-provider.js";

test("Edge TTS is enabled by default without credentials or extra environment variables", () => {
  const provider = createTTSProvider({ env: {}, EdgeTTSClass: class {} });
  assert.equal(provider.provider, "edge");
  assert.equal(provider.configured, true);
});

test("TTS can be explicitly disabled", async () => {
  const provider = createTTSProvider({ env: { TTS_PROVIDER: "disabled" }, EdgeTTSClass: class {} });
  assert.equal(provider.configured, false);
  await assert.rejects(provider.synthesize({ text: "ciao" }), /not configured/);
});

test("Edge TTS requests the selected Italian voice and returns MP3 chunks", async () => {
  let options;
  let receivedText;
  class FakeEdgeTTS {
    constructor(value) { options = value; }
    async *streamAudio(text) {
      receivedText = text;
      yield Buffer.from([73, 68]);
      yield Buffer.from([51, 4, 5]);
    }
  }
  const provider = createTTSProvider({ env: {}, EdgeTTSClass: FakeEdgeTTS });
  const audio = await provider.synthesize({ text: "  buongiorno  ", voice: "it-IT-ElsaNeural" });
  assert.deepEqual([...audio], [73, 68, 51, 4, 5]);
  assert.equal(receivedText, "buongiorno");
  assert.deepEqual(options, {
    voice: "it-IT-ElsaNeural",
    lang: "it-IT",
    outputFormat: "audio-24khz-48kbitrate-mono-mp3",
    timeout: 15000
  });
});

test("Edge TTS selects a Spanish Chilean voice for Spanish source-language segments", async () => {
  let options;
  class FakeEdgeTTS {
    constructor(value) { options = value; }
    async *streamAudio() { yield Buffer.from([73, 68, 51]); }
  }
  const provider = createTTSProvider({ env: {}, EdgeTTSClass: FakeEdgeTTS });
  const audio = await provider.synthesize({ text: "¿Qué significa?", locale: "es-CL" });
  assert.deepEqual([...audio], [73, 68, 51]);
  assert.equal(options.voice, "es-CL-CatalinaNeural");
  assert.equal(options.lang, "es-CL");
});

test("Edge TTS rejects unsupported locales, voices and oversized text before connecting", async () => {
  let constructions = 0;
  class FakeEdgeTTS { constructor() { constructions += 1; } }
  const provider = createTTSProvider({ env: {}, EdgeTTSClass: FakeEdgeTTS });
  await assert.rejects(provider.synthesize({ text: "hello", locale: "en-US" }), { status: 400 });
  await assert.rejects(provider.synthesize({ text: "ciao", voice: "es-CL-CatalinaNeural" }), { status: 400 });
  await assert.rejects(provider.synthesize({ text: "x".repeat(4001) }), { status: 413 });
  assert.equal(constructions, 0);
});

test("Edge TTS converts upstream failures into a controlled gateway error", async () => {
  class FakeEdgeTTS {
    async *streamAudio() { throw new Error("upstream diagnostic details"); }
  }
  const provider = createTTSProvider({ env: {}, EdgeTTSClass: FakeEdgeTTS });
  await assert.rejects(provider.synthesize({ text: "buongiorno" }), {
    status: 502,
    message: "Edge TTS request failed."
  });
});

test("Edge TTS rejects empty audio responses", async () => {
  class FakeEdgeTTS { async *streamAudio() {} }
  const provider = createTTSProvider({ env: {}, EdgeTTSClass: FakeEdgeTTS });
  await assert.rejects(provider.synthesize({ text: "ciao" }), { status: 502 });
});
