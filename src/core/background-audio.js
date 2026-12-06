export function createBackgroundAudioController({ audio, onStatus = () => {} } = {}) {
  if (!audio) {
    return { isPlaying: () => false, setEnabled: async () => false, setVolume: () => 0, sync: () => {} };
  }

  audio.loop = true;
  audio.preload = "none";
  let volume = 0.25;
  try {
    const stored = Number(globalThis.localStorage?.getItem("adaptive-language-tutor.audio.volume"));
    if (Number.isFinite(stored)) volume = Math.max(0, Math.min(1, stored));
  } catch {}
  audio.volume = volume;

  function sync() {
    onStatus({ enabled: !audio.paused, volume });
  }

  async function setEnabled(enabled) {
    if (enabled) {
      try {
        await audio.play();
      } catch {
        sync();
        return false;
      }
    } else {
      audio.pause();
    }
    sync();
    return !audio.paused;
  }

  function setVolume(value) {
    volume = Math.max(0, Math.min(1, Number(value) || 0));
    audio.volume = volume;
    try { globalThis.localStorage?.setItem("adaptive-language-tutor.audio.volume", String(volume)); } catch {}
    onStatus({ enabled: !audio.paused, volume });
    return volume;
  }

  audio.addEventListener?.("play", sync);
  audio.addEventListener?.("pause", sync);
  sync();

  return { isPlaying: () => !audio.paused, setEnabled, setVolume, sync, get volume() { return volume; } };
}
