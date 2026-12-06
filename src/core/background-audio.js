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

export function createBackgroundAudioController({ audio, onStatus = () => {}, audioContextFactory = () => {
  const AudioContextClass = globalThis.AudioContext || globalThis.webkitAudioContext;
  return AudioContextClass ? new AudioContextClass() : null;
} } = {}) {
  if (!audio) return { isPlaying:() => false, setEnabled:async () => false, setVolume:() => 0, startAutoplay:async () => false, sync:() => {} };

  audio.loop = true;
  audio.preload = "auto";
  let volume = readSavedVolume();
  let enabled = readStored(MUSIC_ENABLED_KEY, "true") !== "false";
  let audioContext = null, gainNode = null, contextSetupFailed = false;

  function setupWebAudio() {
    if (gainNode || contextSetupFailed) return gainNode;
    try {
      audioContext = audioContextFactory?.();
      if (!audioContext) return null;
      const source = audioContext.createMediaElementSource(audio);
      gainNode = audioContext.createGain();
      source.connect(gainNode);
      gainNode.connect(audioContext.destination);
      audio.volume = 1;
      gainNode.gain.value = volume;
      return gainNode;
    } catch {
      contextSetupFailed = true;
      audioContext = null;
      gainNode = null;
      return null;
    }
  }
  function applyVolume() {
    const gain = setupWebAudio();
    if (gain) gain.gain.value = volume;
    else audio.volume = volume;
  }
  function sync(extra = {}) {
    onStatus({ enabled, playing:!audio.paused, volume, pending:false, ...extra });
  }
  async function startAutoplay() {
    if (!enabled) { sync(); return false; }
    let playback;
    try {
      setupWebAudio();
      // Keep play() in the same gesture task; do not wait for AudioContext.resume().
      playback = audio.paused ? audio.play() : Promise.resolve();
      const resume = audioContext?.state === "suspended" ? audioContext.resume() : Promise.resolve();
      await Promise.all([playback, resume]);
      sync();
      return !audio.paused;
    } catch (error) {
      // The requested ON state remains ON even when browser autoplay policy blocks sound.
      sync({ pending:true, blocked:error?.name === "NotAllowedError", error:true });
      return false;
    }
  }
  async function setEnabled(value) {
    enabled = Boolean(value);
    try { globalThis.localStorage?.setItem(MUSIC_ENABLED_KEY, String(enabled)); } catch {}
    if (!enabled) {
      audio.pause();
      sync();
      return false;
    }
    void startAutoplay();
    sync({ pending:true });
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
  audio.addEventListener?.("play", () => sync());
  audio.addEventListener?.("pause", () => sync());
  audio.addEventListener?.("error", () => sync({ error:true, pending:false }));
  applyVolume();
  sync();
  return {
    isPlaying:() => !audio.paused,
    setEnabled,
    setVolume,
    startAutoplay,
    sync,
    get enabled() { return enabled; },
    get volume() { return volume; },
    get audioContextState() { return audioContext?.state || "unavailable"; }
  };
}
