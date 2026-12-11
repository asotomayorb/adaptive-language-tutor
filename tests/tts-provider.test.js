import test from "node:test";
import assert from "node:assert/strict";
import { createTTSProvider } from "../server/tts-provider.js";

test("Azure TTS remains disabled until provider and credentials are configured", async () => {
  const provider = createTTSProvider({ env: {}, fetchImpl: () => { throw new Error("must not fetch"); } });
  assert.equal(provider.configured, false);
  await assert.rejects(provider.synthesize({ text: "ciao" }), /not configured/);
});

test("Azure TTS sends escaped Italian SSML and returns MP3 bytes", async () => {
  let request;
  const provider = createTTSProvider({
    env: { TTS_PROVIDER: "azure", AZURE_SPEECH_KEY: "secret", AZURE_SPEECH_REGION: "eastus" },
    fetchImpl: async (url, options) => {
      request = { url, options };
      return { ok: true, arrayBuffer: async () => Uint8Array.from([73, 68, 51]).buffer };
    }
  });
  assert.equal(provider.configured, true);
  const audio = await provider.synthesize({ text: 'Ciao <amico> & "amica"', voice: "it-IT-ElsaNeural" });
  assert.deepEqual([...audio], [73, 68, 51]);
  assert.equal(request.url, "https://eastus.tts.speech.microsoft.com/cognitiveservices/v1");
  assert.equal(request.options.headers["X-Microsoft-OutputFormat"], "audio-24khz-48kbitrate-mono-mp3");
  assert.match(request.options.body, /Ciao &lt;amico&gt; &amp; &quot;amica&quot;/);
  assert.equal(request.options.headers["Ocp-Apim-Subscription-Key"], "secret");
});

test("Azure TTS rejects unsupported locales, voices and oversized text before network access", async () => {
  let calls = 0;
  const provider = createTTSProvider({
    env: { TTS_PROVIDER: "azure", AZURE_SPEECH_KEY: "secret", AZURE_SPEECH_REGION: "eastus" },
    fetchImpl: async () => { calls += 1; throw new Error("unexpected"); }
  });
  await assert.rejects(provider.synthesize({ text: "hello", locale: "en-US" }), { status: 400 });
  await assert.rejects(provider.synthesize({ text: "ciao", voice: "unapproved-voice" }), { status: 400 });
  await assert.rejects(provider.synthesize({ text: "x".repeat(4001) }), { status: 413 });
  assert.equal(calls, 0);
});

test("Azure TTS converts upstream errors into a controlled gateway error", async () => {
  const provider = createTTSProvider({
    env: { TTS_PROVIDER: "azure", AZURE_SPEECH_KEY: "secret", AZURE_SPEECH_REGION: "eastus" },
    fetchImpl: async () => ({ ok: false, status: 429 })
  });
  await assert.rejects(provider.synthesize({ text: "buongiorno" }), { status: 502 });
});
