import test from "node:test";
import assert from "node:assert/strict";
import { createBackgroundAudioController } from "../../src/core/background-audio.js";

function makeAudio() {
  const listeners = {};
  return {
    paused: true, loop: false, preload: "", volume: 1, src: "",
    addEventListener(name, fn) { listeners[name] = fn; },
    load() { this.loadCount = (this.loadCount || 0) + 1; },
    async play() { this.paused = false; listeners.play?.(); },
    pause() { this.paused = true; listeners.pause?.(); },
    async finishTrack() { this.paused = true; await listeners.ended?.(); },
    listeners
  };
}

test("music starts with a usable default volume and can play/pause", async () => {
  const audio = makeAudio();
  const controller = createBackgroundAudioController({ audio });
  assert.equal(controller.isPlaying(), false);
  assert.equal(controller.enabled, true);
  assert.equal(audio.loop, false, "the playlist controller, not the media element, advances tracks");
  assert.equal(audio.preload, "auto");
  assert.equal(controller.volume, 0.08);
  assert.equal(await controller.setEnabled(true), true);
  assert.equal(controller.isPlaying(), true);
  assert.equal(await controller.setEnabled(false), false);
  assert.equal(controller.isPlaying(), false);
});

test("playlist plays Haydn before Bach and loops back to the first track", async () => {
  const audio = makeAudio();
  const tracks = [
    { title:"Hoffstetter — Op. 3 No. 5, II. Andante cantabile", src:"./audio/haydn-op-3-no-5-ii-andante-cantabile.mp3" },
    { title:"Bach — Air on the G String", src:"./audio/air-on-the-g-string.mp3" }
  ];
  const controller = createBackgroundAudioController({ audio, tracks, loopPlaylist:true });
  assert.equal(audio.src, tracks[0].src, "the playlist must begin with the selected Haydn recording");
  assert.equal(controller.getCurrentTrack().title, tracks[0].title);
  await controller.setEnabled(true);
  await audio.finishTrack();
  assert.equal(audio.src, tracks[1].src, "Bach must follow Haydn");
  assert.equal(controller.getCurrentTrack().title, tracks[1].title);
  assert.equal(controller.isPlaying(), true, "the next track should start automatically");
  await audio.finishTrack();
  assert.equal(audio.src, tracks[0].src, "the playlist must loop from Bach back to Haydn");
  assert.equal(controller.getCurrentTrack().title, tracks[0].title);
  assert.equal(controller.isPlaying(), true);
});

test("general volume maps linearly from 0 to 100 percent through native media volume", () => {
  const audio = makeAudio();
  const controller = createBackgroundAudioController({ audio });
  for (const [percent, expected] of [[0,0],[1,0.01],[25,0.25],[50,0.5],[62,0.62],[100,1]]) {
    assert.equal(controller.setVolume(percent / 100), expected);
    assert.equal(audio.volume, expected);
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
    const controller = createBackgroundAudioController({ audio });
    assert.equal(controller.volume, 0);
    assert.equal(audio.volume, 0);
  } finally {
    if (previous === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = previous;
  }
});

test("background music playback is independent from speech synthesis", async () => {
  const audio = makeAudio();
  const controller = createBackgroundAudioController({ audio });
  await controller.setEnabled(true);
  const originalSource = audio.src;
  assert.equal(controller.isPlaying(), true);
  assert.equal(audio.paused, false);
  assert.equal(audio.src, originalSource);
  assert.equal(controller.enabled, true);
});


test("music recovers when iOS Safari interrupts its media element during TTS", async () => {
  const audio = makeAudio();
  const controller = createBackgroundAudioController({ audio });
  await controller.setEnabled(true);
  audio.pause();
  await new Promise(resolve => setTimeout(resolve, 240));
  assert.equal(controller.enabled, true);
  assert.equal(controller.isPlaying(), true);
});

test("background suspension prevents interruption recovery while the page is hidden", async () => {
  const audio = makeAudio();
  const controller = createBackgroundAudioController({ audio });
  await controller.setEnabled(true);
  controller.suspend();
  await new Promise(resolve => setTimeout(resolve, 240));
  assert.equal(controller.isPlaying(), false);
  assert.equal(controller.enabled, true);
});


test("ambient music stays paused for the full TTS interval and resumes afterward", async () => {
  const audio = makeAudio();
  const controller = createBackgroundAudioController({ audio });
  await controller.setEnabled(true);
  assert.equal(controller.isPlaying(), true);
  controller.pauseForSpeech();
  assert.equal(controller.isPlaying(), false);
  await new Promise(resolve => setTimeout(resolve, 240));
  assert.equal(controller.isPlaying(), false, "interruption recovery must not restart music during speech");
  assert.equal(await controller.resumeAfterSpeech(), true);
  assert.equal(controller.isPlaying(), true);
  assert.equal(controller.enabled, true);
});

test("speech completion does not resume music when the page is hidden", async () => {
  const previous = globalThis.document;
  globalThis.document = { hidden:false };
  try {
    const audio = makeAudio();
    const controller = createBackgroundAudioController({ audio });
    await controller.setEnabled(true);
    controller.pauseForSpeech();
    globalThis.document.hidden = true;
    assert.equal(await controller.resumeAfterSpeech(), false);
    assert.equal(controller.isPlaying(), false);
    globalThis.document.hidden = false;
    assert.equal(await controller.resumeFromBackground(), false, "the speech pause remains active until speech ends");
    assert.equal(controller.isPlaying(), false);
    assert.equal(await controller.resumeAfterSpeech(), true);
    assert.equal(controller.isPlaying(), true);
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});
