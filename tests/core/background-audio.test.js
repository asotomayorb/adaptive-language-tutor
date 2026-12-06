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

function makeButton() {
  const listeners = {};
  const classes = new Set();
  return {
    textContent: "", attributes: {}, title: "",
    classList: { toggle(name, enabled) { enabled ? classes.add(name) : classes.delete(name); }, contains: name => classes.has(name) },
    setAttribute(name, value) { this.attributes[name] = value; },
    addEventListener(name, fn) { listeners[name] = fn; },
    click() { listeners.click?.(); }
  };
}

test("background music starts off and toggles independently", async () => {
  const audio = makeAudio();
  const first = makeButton();
  const second = makeButton();
  const controller = createBackgroundAudioController({ audio, buttons: [first, second] });

  assert.equal(controller.isPlaying(), false);
  assert.equal(audio.loop, true);
  assert.equal(audio.preload, "none");
  assert.equal(audio.volume, 0.25);
  assert.equal(first.textContent, "♪");
  assert.equal(first.attributes["aria-pressed"], "false");

  assert.equal(await controller.toggle(), true);
  assert.equal(controller.isPlaying(), true);
  assert.equal(first.textContent, "♫");
  assert.equal(second.attributes["aria-pressed"], "true");

  assert.equal(await controller.toggle(), false);
  assert.equal(controller.isPlaying(), false);
  assert.equal(first.attributes["aria-pressed"], "false");
});

test("failed playback leaves the control in the off state", async () => {
  const audio = makeAudio();
  audio.play = async () => { throw new Error("autoplay blocked"); };
  const button = makeButton();
  const controller = createBackgroundAudioController({ audio, buttons: [button] });

  assert.equal(await controller.toggle(), false);
  assert.equal(controller.isPlaying(), false);
  assert.equal(button.attributes["aria-pressed"], "false");
});
