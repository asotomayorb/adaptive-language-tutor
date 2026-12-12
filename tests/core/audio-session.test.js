import test from "node:test";
import assert from "node:assert/strict";
import { configureAudioSession } from "../../src/core/audio-session.js";

test("configures the page audio session for media playback when supported", () => {
  const navigatorRef = { audioSession:{ type:"auto" } };
  assert.equal(configureAudioSession(navigatorRef), true);
  assert.equal(navigatorRef.audioSession.type, "playback");
});

test("leaves browsers without AudioSession API untouched", () => {
  assert.equal(configureAudioSession({}), false);
});
