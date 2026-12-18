import test from "node:test";
import assert from "node:assert/strict";
import { createRemoteSpeechController } from "../../src/core/remote-speech.js";

function createAudio() {
  const listeners = new Map();
  return {
    paused: true,
    currentTime: 0,
    duration: 2,
    volume: 1,
    playbackRate: 1,
    src: "",
    addEventListener(type, callback, options = {}) {
      const items = listeners.get(type) || [];
      items.push({ callback, once:Boolean(options.once) });
      listeners.set(type, items);
    },
    removeEventListener(type, callback) {
      listeners.set(type, (listeners.get(type) || []).filter(item => item.callback !== callback));
    },
    dispatch(type) {
      for (const item of [...(listeners.get(type) || [])]) {
        item.callback();
        if (item.once) this.removeEventListener(type, item.callback);
      }
    },
    removeAttribute(name) { if (name === "src") this.src = ""; },
    load() {},
    play() { this.paused = false; return Promise.resolve(); },
    pause() { this.paused = true; },
    finish() {
      this.currentTime = this.duration;
      this.dispatch("timeupdate");
      this.paused = true;
      this.dispatch("ended");
    }
  };
}

function createUrlApi() {
  let index = 0;
  const revoked = [];
  return {
    revoked,
    createObjectURL() { index += 1; return "blob:clip-" + index; },
    revokeObjectURL(value) { revoked.push(value); }
  };
}

function response() {
  return {
    ok: true,
    headers: { get: () => "audio/mpeg" },
    blob: async () => new Blob(["fake-mp3"], { type:"audio/mpeg" })
  };
}

async function waitFor(predicate) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (predicate()) return;
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  assert.fail("Timed out waiting for speech controller state.");
}

test("remote speech requests MP3 in the segment locale and completes a sequence in order", async () => {
  const audio = createAudio();
  const urlApi = createUrlApi();
  const requests = [];
  const statuses = [];
  const controller = createRemoteSpeechController({
    audio, urlApi, storage:null, onStatus:status => statuses.push(status),
    fetchImpl:async (path, options) => { requests.push({ path, body:JSON.parse(options.body) }); return response(); }
  });
  assert.equal(controller.supported, true);
  const result = controller.speakSequence([
    { text:"¿Qué significa", locale:"es-CL" },
    { text:"buongiorno", locale:"it-IT" }
  ]);
  assert.deepEqual(result, { spoken:true, count:2 });
  await waitFor(() => audio.src === "blob:clip-1");
  assert.deepEqual(requests[0], {
    path:"/api/tts",
    body:{ text:"¿Qué significa", locale:"es-CL", voice:"es-CL-CatalinaNeural" }
  });
  audio.finish();
  await waitFor(() => audio.src === "blob:clip-2");
  assert.deepEqual(requests[1].body, { text:"buongiorno", locale:"it-IT", voice:"it-IT-IsabellaNeural" });
  audio.finish();
  await waitFor(() => statuses.at(-1)?.speaking === false);
  assert.equal(controller.speaking, false);
  assert.deepEqual(urlApi.revoked, ["blob:clip-1", "blob:clip-2"]);
});

test("remote speech reports approximate character progress for passage controls", async () => {
  const audio = createAudio();
  let boundary;
  const controller = createRemoteSpeechController({
    audio, urlApi:createUrlApi(), storage:null,
    fetchImpl:async () => response()
  });
  controller.speak("buongiorno", "it-IT", { onBoundary:event => { boundary = event; } });
  await waitFor(() => audio.src === "blob:clip-1");
  audio.currentTime = 1;
  audio.duration = 2;
  audio.dispatch("timeupdate");
  assert.equal(boundary.charIndex, 5);
  controller.stop();
});

test("remote speech can pause, resume and stop the active MP3", async () => {
  const audio = createAudio();
  const controller = createRemoteSpeechController({
    audio, urlApi:createUrlApi(), storage:null,
    fetchImpl:async () => response()
  });
  controller.speak("ciao", "it-IT");
  await waitFor(() => audio.src === "blob:clip-1");
  assert.equal(controller.pause(), true);
  assert.equal(controller.paused, true);
  assert.equal(controller.resume(), true);
  assert.equal(controller.paused, false);
  controller.stop();
  assert.equal(controller.speaking, false);
  assert.equal(audio.paused, true);
});

test("remote speech ignores a clip response that arrives after cancellation", async () => {
  const audio = createAudio();
  let resolveFetch;
  const controller = createRemoteSpeechController({
    audio, urlApi:createUrlApi(), storage:null,
    fetchImpl:() => new Promise(resolve => { resolveFetch = resolve; })
  });
  controller.speak("ciao", "it-IT");
  controller.stop();
  resolveFetch(response());
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(audio.src, "");
  assert.equal(controller.speaking, false);
});

test("remote speech stores enable and volume preferences", () => {
  const values = new Map();
  const storage = {
    getItem:key => values.has(key) ? values.get(key) : null,
    setItem:(key,value) => values.set(key,value)
  };
  const audio = createAudio();
  const controller = createRemoteSpeechController({
    audio, urlApi:createUrlApi(), storage, fetchImpl:async () => response()
  });
  controller.setVolume(0.4);
  controller.setEnabled(false);
  assert.equal(audio.volume, 0.4);
  assert.equal(values.get("adaptive-language-tutor.audio.speech-volume.v1"), "0.4");
  assert.equal(values.get("adaptive-language-tutor.audio.auto"), "false");
});


test("remote speech unlock is requested once and is not repeated after success", async () => {
  const audio = createAudio();
  const controller = createRemoteSpeechController({
    audio, urlApi:createUrlApi(), storage:null, fetchImpl:async () => response()
  });
  assert.equal(controller.unlock(), true);
  assert.equal(controller.unlock(), false);
  await Promise.resolve();
  assert.equal(controller.unlock(), false);
  assert.equal(audio.paused, true);
});

test("remote speech exposes a safe server error when MP3 synthesis fails", async () => {
  const audio = createAudio();
  const statuses = [];
  const controller = createRemoteSpeechController({
    audio, urlApi:createUrlApi(), storage:null,
    onStatus:status => statuses.push(status),
    fetchImpl:async () => ({
      ok:false,
      status:502,
      json:async () => ({ error:"El servicio de pronunciación no está disponible temporalmente." })
    })
  });
  controller.speak("ciao", "it-IT");
  await waitFor(() => statuses.at(-1)?.error === true);
  assert.equal(statuses.at(-1).message, "El servicio de pronunciación no está disponible temporalmente.");
  assert.equal(controller.speaking, false);
});
