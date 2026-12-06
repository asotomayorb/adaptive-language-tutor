import test from "node:test";
import assert from "node:assert/strict";
import { createBackgroundAudioController } from "../../src/core/background-audio.js";

function makeAudio() {
  const listeners = {};
  return {
    paused: true, loop: false, preload: "", volume: 1,
    addEventListener(name, fn) { listeners[name] = fn; },
    async play() { this.paused = false; listeners.play?.(); },
    pause() { this.paused = true; listeners.pause?.(); }
  };
}

function makeAudioContext() {
  const gain = { gain: { value: 1 }, connect() {} };
  return {
    state: "running",
    destination: {},
    createMediaElementSource() { return { connect() {} }; },
    createGain() { return gain; },
    async resume() { this.state = "running"; },
    gain
  };
}

test("music starts with a usable default volume and can play/pause", async () => {
  const audio = makeAudio();
  const controller = createBackgroundAudioController({ audio, audioContextFactory: makeAudioContext });
  assert.equal(controller.isPlaying(), false);
  assert.equal(controller.enabled, true);
  assert.equal(audio.loop, true);
  assert.equal(audio.preload, "auto");
  assert.equal(controller.volume, 0.25);
  assert.equal(await controller.setEnabled(true), true);
  assert.equal(controller.isPlaying(), true);
  assert.equal(await controller.setEnabled(false), false);
  assert.equal(controller.isPlaying(), false);
});

test("general volume maps linearly from 0 to 100 percent through Web Audio gain", () => {
  const audio = makeAudio();
  let context;
  const controller = createBackgroundAudioController({
    audio,
    audioContextFactory: () => (context = makeAudioContext())
  });
  for (const [percent, expected] of [[0,0],[1,0.01],[25,0.25],[50,0.5],[62,0.62],[100,1]]) {
    assert.equal(controller.setVolume(percent / 100), expected);
    assert.equal(context.gain.gain.value, expected);
  }
});

test("autoplay failure remains recoverable on a later user gesture", async () => {
  const audio = makeAudio();
  let blocked = true;
  audio.play = async () => {
    if (blocked) throw Object.assign(new Error("autoplay blocked"), { name:"NotAllowedError" });
    audio.paused = false;
  };
  const controller = createBackgroundAudioController({ audio });
  assert.equal(await controller.startAutoplay(), false);
  assert.equal(controller.enabled, true, "autoplay rejection must not switch the requested setting OFF");
  blocked = false;
  assert.equal(await controller.setEnabled(true), true);
  assert.equal(controller.isPlaying(), true);
});

test("volume zero is preserved rather than treated as a missing preference", () => {
  const previous = globalThis.localStorage;
  globalThis.localStorage = { getItem: () => "0", setItem() {} };
  try {
    const audio = makeAudio();
    const controller = createBackgroundAudioController({ audio, audioContextFactory: () => null });
    assert.equal(controller.volume, 0);
    assert.equal(audio.volume, 0);
  } finally {
    if (previous === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = previous;
  }
});
