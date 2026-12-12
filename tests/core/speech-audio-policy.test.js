import test from "node:test";
import assert from "node:assert/strict";
import { syncSpeechMusicForSpeech } from "../../src/core/speech-audio-policy.js";

function createMusicSpy() {
  const calls = [];
  return {
    calls,
    pauseForSpeech() { calls.push("pause"); return true; },
    resumeAfterSpeech() { calls.push("resume"); return Promise.resolve(true); }
  };
}

test("remote MP3 TTS does not explicitly pause or resume background music on iPhone Safari", () => {
  const backgroundAudio = createMusicSpy();
  assert.equal(syncSpeechMusicForSpeech({ engine:"remote", speaking:true, isSafariIOS:true, backgroundAudio }), false);
  assert.equal(syncSpeechMusicForSpeech({ engine:"remote", speaking:false, isSafariIOS:true, backgroundAudio }), false);
  assert.deepEqual(backgroundAudio.calls, []);
});

test("device Web Speech retains the iPhone Safari pause/resume workaround", () => {
  const backgroundAudio = createMusicSpy();
  assert.equal(syncSpeechMusicForSpeech({ engine:"device", speaking:true, isSafariIOS:true, backgroundAudio }), true);
  assert.equal(syncSpeechMusicForSpeech({ engine:"device", speaking:false, isSafariIOS:true, backgroundAudio }), true);
  assert.deepEqual(backgroundAudio.calls, ["pause", "resume"]);
});

test("non-Safari browsers do not alter background music for either speech engine", () => {
  const backgroundAudio = createMusicSpy();
  for (const engine of ["remote", "device"]) {
    syncSpeechMusicForSpeech({ engine, speaking:true, isSafariIOS:false, backgroundAudio });
    syncSpeechMusicForSpeech({ engine, speaking:false, isSafariIOS:false, backgroundAudio });
  }
  assert.deepEqual(backgroundAudio.calls, []);
});
