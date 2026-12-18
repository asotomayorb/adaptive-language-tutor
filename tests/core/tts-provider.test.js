import test from "node:test";
import assert from "node:assert/strict";
import { createTTSProvider } from "../../server/tts-provider.js";

test("Edge provider returns a non-empty MP3 stream using the selected locale voice", async () => {
  let options;
  let spokenText;
  class FakeEdgeTTS {
    constructor(value) { options = value; }
    async *streamAudio(text) {
      spokenText = text;
      yield Buffer.from("ID3\u0004\u0000\u0000", "binary");
      yield Buffer.from([1, 2, 3]);
    }
  }
  const provider = createTTSProvider({ env:{ TTS_PROVIDER:"edge" }, EdgeTTSClass:FakeEdgeTTS });
  const audio = await provider.synthesize({ text:"  Buongiorno  ", locale:"it-IT" });
  assert.equal(spokenText, "Buongiorno");
  assert.equal(options.voice, "it-IT-IsabellaNeural");
  assert.equal(options.lang, "it-IT");
  assert.equal(options.outputFormat, "audio-24khz-48kbitrate-mono-mp3");
  assert.equal(options.timeout, 30000);
  assert.equal(audio.subarray(0, 3).toString("ascii"), "ID3");
  assert.ok(audio.length > 3);
});

test("Edge provider rejects an empty or invalid MP3 payload", async () => {
  const warnings = [];
  class FakeEdgeTTS {
    async *streamAudio() { yield Buffer.from("not an mp3"); }
  }
  const provider = createTTSProvider({
    env:{ TTS_PROVIDER:"edge" },
    EdgeTTSClass:FakeEdgeTTS,
    logger:{ warn:(...args) => warnings.push(args) }
  });
  await assert.rejects(
    provider.synthesize({ text:"ciao", locale:"it-IT" }),
    error => error.status === 502 && /invalid MP3/i.test(error.message)
  );
  assert.equal(warnings.length, 1);
});

test("Edge provider preserves upstream failure status and records safe diagnostics", async () => {
  const warnings = [];
  class FakeEdgeTTS {
    async *streamAudio() {
      const error = new Error("WebSocket handshake failed");
      error.code = "ECONNRESET";
      throw error;
    }
  }
  const provider = createTTSProvider({
    env:{ TTS_PROVIDER:"edge" },
    EdgeTTSClass:FakeEdgeTTS,
    logger:{ warn:(...args) => warnings.push(args) }
  });
  await assert.rejects(
    provider.synthesize({ text:"ciao", locale:"it-IT" }),
    error => error.status === 502 && /Edge TTS request failed/.test(error.message)
  );
  assert.deepEqual(warnings[0][1], { name:"Error", code:"ECONNRESET", status:null });
});
