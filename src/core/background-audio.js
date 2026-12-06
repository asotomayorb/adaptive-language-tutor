const VOLUME_KEY = "adaptive-language-tutor.audio.volume.v2";
const DEFAULT_VOLUME = 0.25;

function readSavedVolume() {
  try {
    const stored = globalThis.localStorage?.getItem(VOLUME_KEY);
    if (stored === null || stored === undefined || stored === "") return DEFAULT_VOLUME;
    const value = Number(stored);
    return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : DEFAULT_VOLUME;
  } catch {
    return DEFAULT_VOLUME;
  }
}

export function createBackgroundAudioController({
  audio,
  onStatus = () => {},
  audioContextFactory = () => {
    const AudioContextClass = globalThis.AudioContext || globalThis.webkitAudioContext;
    return AudioContextClass ? new AudioContextClass() : null;
  }
} = {}) {
  if (!audio) {
    return { isPlaying: () => false, setEnabled: async () => false, setVolume: () => 0, startAutoplay: async () => false, sync: () => {} };
  }

  audio.loop = true;
  audio.preload = "auto";
  let volume = readSavedVolume();
  let audioContext = null;
  let gainNode = null;
  let mediaSource = null;
  let contextSetupFailed = false;

  function setupWebAudio() {
    if (gainNode || contextSetupFailed) return gainNode;
    try {
      audioContext = audioContextFactory?.();
      if (!audioContext) return null;
      mediaSource = audioContext.createMediaElementSource(audio);
      gainNode = audioContext.createGain();
      mediaSource.connect(gainNode);
      gainNode.connect(audioContext.destination);
      audio.volume = 1;
      gainNode.gain.value = volume;
      return gainNode;
    } catch {
      contextSetupFailed = true;
      audioContext = null;
      gainNode = null;
      mediaSource = null;
      return null;
    }
  }

  function applyVolume() {
    const gain = setupWebAudio();
    if (gain) gain.gain.value = volume;
    else audio.volume = volume;
  }

  function sync(extra = {}) {
    onStatus({ enabled: !audio.paused, volume, pending: false, ...extra });
  }

  async function startAutoplay() {
    try {
      setupWebAudio();
      // Invoke play() synchronously in the user-gesture task before awaiting
      // AudioContext.resume(); otherwise mobile browsers may lose activation.
      const playback = audio.paused ? audio.play() : Promise.resolve();
      const contextResume = audioContext?.state === "suspended"
        ? audioContext.resume()
        : Promise.resolve();
      await Promise.all([playback, contextResume]);
      sync();
      return !audio.paused;
    } catch (error) {
      sync({ pending: true, blocked: error?.name === "NotAllowedError" });
      return false;
    }
  }

  async function setEnabled(enabled) {
    if (enabled) return startAutoplay();
    audio.pause();
    sync();
    return false;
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
  audio.addEventListener?.("error", () => sync({ error: true }));
  applyVolume();
  sync();

  return {
    isPlaying: () => !audio.paused,
    setEnabled,
    setVolume,
    startAutoplay,
    sync,
    get volume() { return volume; },
    get audioContextState() { return audioContext?.state || "unavailable"; }
  };
}
