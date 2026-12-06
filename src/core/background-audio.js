export function createBackgroundAudioController({ audio, buttons = [] } = {}) {
  const controls = buttons.filter(Boolean);
  if (!audio) {
    return { isPlaying: () => false, toggle: async () => false, sync: () => {} };
  }

  audio.loop = true;
  audio.preload = "none";
  if (typeof audio.volume === "number") audio.volume = 0.25;

  function sync() {
    const playing = !audio.paused;
    controls.forEach(button => {
      button.textContent = playing ? "♫" : "♪";
      button.setAttribute("aria-pressed", String(playing));
      button.setAttribute("aria-label", playing ? "Silenciar música de fondo" : "Activar música de fondo");
      button.title = playing ? "Silenciar música" : "Activar música";
      button.classList.toggle("music-off", !playing);
    });
  }

  async function toggle() {
    if (audio.paused) {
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

  audio.addEventListener?.("play", sync);
  audio.addEventListener?.("pause", sync);
  controls.forEach(button => button.addEventListener("click", () => { void toggle(); }));
  sync();

  return { isPlaying: () => !audio.paused, toggle, sync };
}
