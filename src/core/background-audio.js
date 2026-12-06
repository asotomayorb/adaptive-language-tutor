const VOLUME_KEY = "adaptive-language-tutor.audio.volume.v2";
const MUSIC_ENABLED_KEY = "adaptive-language-tutor.audio.music.enabled";
const DEFAULT_VOLUME = 0.25;

function readStored(key, fallback) {
  try {
    const value = globalThis.localStorage?.getItem(key);
    return value === null || value === undefined ? fallback : value;
  } catch { return fallback; }
}
function readSavedVolume() {
  const stored = readStored(VOLUME_KEY, null);
  if (stored === null || stored === "") return DEFAULT_VOLUME;
  const value = Number(stored);
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : DEFAULT_VOLUME;
}

export function createBackgroundAudioController({ audio, onStatus = () => {} } = {}) {
  if (!audio) return { isPlaying:() => false, setEnabled:async () => false, setVolume:() => 0, startAutoplay:async () => false, sync:() => {} };

  audio.loop = true;
  audio.preload = "auto";
  audio.muted = false;
  let volume = readSavedVolume();
  let enabled = readStored(MUSIC_ENABLED_KEY, "true") !== "false";
  let lastError = null;

  function sync(extra = {}) {
    onStatus({ enabled, playing:!audio.paused, volume, pending:false, error:lastError, ...extra });
  }
  function applyVolume() {
    // Use the native media element volume. Routing through Web Audio can leave
    // mobile playback silent when its AudioContext remains suspended.
    audio.volume = volume;
  }
  async function startAutoplay() {
    if (!enabled) { sync(); return false; }
    try {
      audio.muted = false;
      if (audio.paused) await audio.play();
      lastError = null;
      sync();
      return !audio.paused;
    } catch (error) {
      lastError = error?.name || "playback-error";
      sync({ pending:true, blocked:error?.name === "NotAllowedError" });
      return false;
    }
  }
  async function setEnabled(value) {
    enabled = Boolean(value);
    try { globalThis.localStorage?.setItem(MUSIC_ENABLED_KEY, String(enabled)); } catch {}
    if (!enabled) {
      audio.pause();
      lastError = null;
      sync();
      return false;
    }
    // Called directly from the switch's user-activation handler.
    await startAutoplay();
    return true;
  }
  function setVolume(value) {
    const numeric = Number(value);
    volume = Number.isFinite(numeric) ? Math.max(0, Math.min(1, numeric)) : 0;
    applyVolume();
    try { globalThis.localStorage?.setItem(VOLUME_KEY, String(volume)); } catch {}
    sync();
    return volume;
  }
  audio.addEventListener?.("play", () => { lastError = null; sync(); });
  audio.addEventListener?.("pause", () => sync());
  audio.addEventListener?.("error", () => {
    lastError = audio.error?.code ? "media-error-" + audio.error.code : "media-error";
    sync({ error:true, pending:false });
  });
  applyVolume();
  try { audio.load?.(); } catch {}
  sync();
  return {
    isPlaying:() => !audio.paused,
    setEnabled,
    setVolume,
    startAutoplay,
    sync,
    get enabled() { return enabled; },
    get volume() { return volume; },
    get lastError() { return lastError; }
  };
}
