import { configureAudioSession } from "./audio-session.js";

const VOLUME_KEY = "adaptive-language-tutor.audio.volume.v3";
const MUSIC_ENABLED_KEY = "adaptive-language-tutor.audio.music.enabled";
const DEFAULT_VOLUME = 0.08;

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

export function createBackgroundAudioController({ audio, tracks = [], loopPlaylist = true, onStatus = () => {} } = {}) {
  if (!audio) return {
    isPlaying:() => false, setEnabled:async () => false, setVolume:() => 0,
    startAutoplay:async () => false, sync:() => {}, getCurrentTrack:() => null
  };

  const playlist = Array.isArray(tracks) && tracks.length
    ? tracks.filter(track => track?.src)
    : [{ src:audio.currentSrc || audio.src || "", title:"" }];
  let currentTrackIndex = 0;
  audio.loop = false; // The controller loops the complete playlist, not each file.
  audio.preload = "auto";
  audio.muted = false;
  let volume = readSavedVolume();
  let enabled = readStored(MUSIC_ENABLED_KEY, "true") !== "false";
  let lastError = null;
  let suspended = false;
  let speechPaused = false;
  let resumeTimer = null;
  let resumeAttempts = 0;
  const resumeDelays = [180, 520, 1200];

  function clearResumeTimer() {
    if (resumeTimer) clearTimeout(resumeTimer);
    resumeTimer = null;
  }
  function scheduleInterruptedPlaybackRecovery() {
    if (!enabled || suspended || globalThis.document?.hidden || resumeTimer || !audio.paused) return;
    if (resumeAttempts >= resumeDelays.length) {
      sync({ pending:true, interrupted:true });
      return;
    }
    const delay = resumeDelays[resumeAttempts++];
    resumeTimer = setTimeout(async () => {
      resumeTimer = null;
      if (!enabled || suspended || speechPaused || globalThis.document?.hidden || !audio.paused) return;
      await startAutoplay();
      if (audio.paused) scheduleInterruptedPlaybackRecovery();
      else resumeAttempts = 0;
    }, delay);
  }

  function currentTrack() { return playlist[currentTrackIndex] || null; }
  function sync(extra = {}) {
    onStatus({
      enabled, playing:!audio.paused, volume, pending:false, error:lastError,
      track:currentTrack(), trackIndex:currentTrackIndex, trackCount:playlist.length,
      ...extra
    });
  }
  function applyVolume() {
    // Use native media volume; Web Audio can leave mobile playback silent.
    audio.volume = volume;
  }
  function loadCurrentTrack() {
    const track = currentTrack();
    if (!track?.src) return false;
    audio.src = track.src;
    try { audio.load?.(); } catch {}
    return true;
  }
  async function startAutoplay() {
    if (!enabled || speechPaused || suspended || globalThis.document?.hidden) { sync({ pending:enabled && (speechPaused || suspended) }); return false; }
    try {
      if (!currentTrack()?.src) loadCurrentTrack();
      configureAudioSession();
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
  async function advanceTrack() {
    if (!enabled || !playlist.length) return false;
    if (currentTrackIndex + 1 >= playlist.length) {
      if (!loopPlaylist) { sync(); return false; }
      currentTrackIndex = 0;
    } else {
      currentTrackIndex += 1;
    }
    loadCurrentTrack();
    return startAutoplay();
  }
  async function setEnabled(value) {
    enabled = Boolean(value);
    try { globalThis.localStorage?.setItem(MUSIC_ENABLED_KEY, String(enabled)); } catch {}
    if (!enabled) {
      clearResumeTimer();
      resumeAttempts = 0;
      audio.pause();
      lastError = null;
      sync();
      return false;
    }
    suspended = false;
    clearResumeTimer();
    resumeAttempts = 0;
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
  audio.addEventListener?.("play", () => {
    lastError = null;
    clearResumeTimer();
    resumeAttempts = 0;
    sync();
  });
  audio.addEventListener?.("pause", () => {
    sync();
    // iOS Safari can pause page media when Web Speech starts. Retry while the
    // page remains visible and the user's Music setting is still ON.
    scheduleInterruptedPlaybackRecovery();
  });
  audio.addEventListener?.("ended", () => { void advanceTrack(); });
  audio.addEventListener?.("error", () => {
    lastError = audio.error?.code ? "media-error-" + audio.error.code : "media-error";
    sync({ error:true, pending:false });
  });
  applyVolume();
  if (playlist.length) loadCurrentTrack();
  sync();
  return {
    isPlaying:() => !audio.paused,
    setEnabled,
    setVolume,
    suspend() {
      suspended = true;
      clearResumeTimer();
      resumeAttempts = 0;
      if (!audio.paused) audio.pause();
    },
    pauseForSpeech() {
      if (!enabled) return false;
      speechPaused = true;
      clearResumeTimer();
      resumeAttempts = 0;
      if (!audio.paused) audio.pause();
      return true;
    },
    resumeAfterSpeech() {
      speechPaused = false;
      if (!enabled || suspended || globalThis.document?.hidden) return Promise.resolve(false);
      return startAutoplay();
    },
    resumeFromBackground() {
      if (!enabled) return Promise.resolve(false);
      suspended = false;
      if (speechPaused) return Promise.resolve(false);
      return startAutoplay();
    },
    startAutoplay,
    sync,
    get enabled() { return enabled; },
    get volume() { return volume; },
    get lastError() { return lastError; },
    getCurrentTrack:currentTrack
  };
}
