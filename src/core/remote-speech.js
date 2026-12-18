import { SOURCE_LANGUAGE, TARGET_LANGUAGE } from "./language-pair.js";
const DEFAULT_PREFERENCE_KEY = "adaptive-language-tutor.audio.auto";
const SPEECH_VOLUME_KEY = "adaptive-language-tutor.audio.speech-volume.v1";
const DEFAULT_SPEECH_VOLUME = 0.9;
const SILENT_AUDIO = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
const VOICE_BY_LOCALE = Object.freeze({
  [TARGET_LANGUAGE.locale]: TARGET_LANGUAGE.locale + "-IsabellaNeural",
  [SOURCE_LANGUAGE.locale]: SOURCE_LANGUAGE.locale + "-CatalinaNeural"
});

function readStored(storage, key, fallback) {
  try {
    const value = storage?.getItem(key);
    return value === null || value === undefined ? fallback : value;
  } catch {
    return fallback;
  }
}

export function createRemoteSpeechController({
  audio,
  fetchImpl = globalThis.fetch,
  urlApi = globalThis.URL,
  storage = globalThis.localStorage,
  onStatus = () => {},
  preferenceKey = DEFAULT_PREFERENCE_KEY,
  apiPath = "/api/tts"
} = {}) {
  const supported = Boolean(audio && typeof audio.play === "function" && fetchImpl && typeof urlApi?.createObjectURL === "function");
  let enabled = readStored(storage, preferenceKey, "true") !== "false";
  let volume = DEFAULT_SPEECH_VOLUME;
  const storedVolume = Number(readStored(storage, SPEECH_VOLUME_KEY, String(DEFAULT_SPEECH_VOLUME)));
  if (Number.isFinite(storedVolume)) volume = Math.max(0, Math.min(1, storedVolume));
  let generation = 0;
  let active = false;
  let paused = false;
  let audioPrimed = false;
  let audioUnlockPending = false;
  let currentUrl = null;
  let currentSegment = null;
  let currentResolver = null;

  function report(extra = {}) {
    onStatus({ enabled, supported, speaking:active, paused, ...extra });
  }

  function releaseUrl() {
    if (!currentUrl) return;
    try { urlApi.revokeObjectURL(currentUrl); } catch {}
    currentUrl = null;
  }

  function clearMedia() {
    try { audio?.pause?.(); } catch {}
    try {
      if (audio) {
        audio.removeAttribute?.("src");
        audio.src = "";
        audio.load?.();
      }
    } catch {}
    releaseUrl();
    currentSegment = null;
  }

  function cancelCurrent() {
    const resolve = currentResolver;
    currentResolver = null;
    resolve?.(false);
    clearMedia();
  }

  function unlock() {
    if (!supported || audioPrimed || audioUnlockPending) return false;
    audioUnlockPending = true;
    try {
      audio.src = SILENT_AUDIO;
      audio.currentTime = 0;
      Promise.resolve(audio.play()).then(() => {
        audio.pause();
        try { audio.currentTime = 0; } catch {}
        audioPrimed = true;
        audioUnlockPending = false;
      }).catch(() => { audioUnlockPending = false; });
      return true;
    } catch {
      audioUnlockPending = false;
      return false;
    }
  }

  async function requestClip(segment, requestGeneration) {
    const voice = VOICE_BY_LOCALE[segment.locale];
    if (!voice) throw new Error("Unsupported speech locale.");
    const response = await fetchImpl(apiPath, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text:segment.text, locale:segment.locale, voice }),
      ...(globalThis.AbortSignal?.timeout ? { signal:globalThis.AbortSignal.timeout(35000) } : {})
    });
    if (!response?.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload?.error || "Speech synthesis request failed (HTTP " + response.status + ").");
    }
    const contentType = response.headers?.get?.("content-type") || "";
    if (contentType && !contentType.toLowerCase().includes("audio/mpeg")) {
      throw new Error("Speech service returned an unsupported format.");
    }
    const blob = await response.blob();
    if (!blob || !blob.size) throw new Error("Speech service returned empty audio.");
    return requestGeneration === generation ? blob : null;
  }

  function playClip(blob, segment, requestGeneration) {
    return new Promise((resolve, reject) => {
      if (requestGeneration !== generation) return resolve(false);
      let settled = false;
      const objectUrl = urlApi.createObjectURL(blob);
      currentUrl = objectUrl;
      currentSegment = segment;

      const cleanup = () => {
        audio.removeEventListener?.("ended", handleEnded);
        audio.removeEventListener?.("error", handleError);
        if (currentResolver === cancel) currentResolver = null;
        if (currentUrl === objectUrl) releaseUrl();
        if (currentSegment === segment) currentSegment = null;
      };
      const finish = value => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(value);
      };
      const handleEnded = () => finish(true);
      const handleError = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error("MP3 playback failed."));
      };
      const cancel = () => finish(false);
      currentResolver = cancel;

      audio.addEventListener?.("ended", handleEnded, { once:true });
      audio.addEventListener?.("error", handleError, { once:true });
      try {
        audio.src = objectUrl;
        audio.volume = volume;
        audio.playbackRate = 1;
        audio.currentTime = 0;
        audio.load?.();
        Promise.resolve(audio.play()).catch(handleError);
      } catch {
        handleError();
      }
    });
  }

  async function playSegments(segments, options, requestGeneration) {
    try {
      for (const segment of segments) {
        if (requestGeneration !== generation || !enabled) return;
        const blob = await requestClip(segment, requestGeneration);
        if (!blob || requestGeneration !== generation || !enabled) return;
        const played = await playClip(blob, segment, requestGeneration);
        if (!played || requestGeneration !== generation || !enabled) return;
      }
      if (requestGeneration === generation && enabled) {
        active = false;
        paused = false;
        report({ speaking:false, paused:false });
        options.onEnd?.();
      }
    } catch (error) {
      if (requestGeneration !== generation) return;
      active = false;
      paused = false;
      cancelCurrent();
      const message = error?.name === "TimeoutError"
        ? "La generación del audio tardó demasiado. Inténtalo nuevamente."
        : (error?.message || "No se pudo generar el audio.");
      report({ speaking:false, paused:false, error:true, speechError:true, message });
    }
  }

  function start(segments, options = {}) {
    if (!enabled) return { spoken:false, reason:"disabled" };
    if (!supported) return { spoken:false, reason:"unavailable" };
    const requested = (Array.isArray(segments) ? segments : [])
      .map(item => ({ ...item, text:String(item?.text || "").trim(), locale:String(item?.locale || "") }))
      .filter(item => item.text && item.locale);
    if (!requested.length) return { spoken:false, reason:"empty" };

    generation += 1;
    cancelCurrent();
    active = true;
    paused = false;
    report({ speaking:true, paused:false, locale:requested[0].locale });
    void playSegments(requested, options, generation);
    return { spoken:true, count:requested.length };
  }

  audio?.addEventListener?.("timeupdate", () => {
    if (!currentSegment?.onBoundary) return;
    const duration = Number(audio.duration);
    const currentTime = Number(audio.currentTime);
    if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(currentTime)) return;
    const charIndex = Math.min(currentSegment.text.length, Math.floor(currentSegment.text.length * currentTime / duration));
    currentSegment.onBoundary({ charIndex, elapsedTime:currentTime * 1000, duration:duration * 1000 });
  });

  report();
  return {
    supported,
    get enabled() { return enabled; },
    setEnabled(value) {
      enabled = Boolean(value);
      try { storage?.setItem(preferenceKey, String(enabled)); } catch {}
      if (!enabled) {
        generation += 1;
        active = false;
        paused = false;
        cancelCurrent();
      }
      report({ speaking:active, paused });
      return enabled;
    },
    setVolume(value) {
      const numeric = Number(value);
      volume = Number.isFinite(numeric) ? Math.max(0, Math.min(1, numeric)) : 0;
      if (audio) audio.volume = volume;
      try { storage?.setItem(SPEECH_VOLUME_KEY, String(volume)); } catch {}
      return volume;
    },
    get volume() { return volume; },
    speak(text, locale, options = {}) {
      return start([{ text, locale, onBoundary:options.onBoundary }], options);
    },
    speakSequence(segments, options = {}) {
      return start(segments, options);
    },
    pause() {
      if (!active || !currentResolver || audio.paused) return false;
      try {
        audio.pause();
        paused = true;
        report({ speaking:true, paused:true });
        return true;
      } catch {
        return false;
      }
    },
    resume() {
      if (!active || !currentResolver || !audio.paused) return false;
      try {
        paused = false;
        Promise.resolve(audio.play()).catch(() => {
          if (!active) return;
          active = false;
          report({ speaking:false, paused:false, error:true, speechError:true });
        });
        report({ speaking:true, paused:false });
        return true;
      } catch {
        return false;
      }
    },
    stop() {
      generation += 1;
      active = false;
      paused = false;
      cancelCurrent();
      report({ speaking:false, paused:false });
    },
    unlock,
    get paused() { return paused; },
    get speaking() { return active; },
    findVoice: locale => VOICE_BY_LOCALE[locale] || null
  };
}
