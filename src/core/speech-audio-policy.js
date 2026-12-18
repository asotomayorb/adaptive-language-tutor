// Safari iOS may serialize Web Speech and HTML media playback. Keep the
// legacy device-voice workaround isolated from remote MP3 playback, which
// should be allowed to mix with the background music.
export function syncSpeechMusicForSpeech({ engine, speaking, isSafariIOS, backgroundAudio } = {}) {
  if (!isSafariIOS || engine !== "device") return false;
  if (speaking === true) return Boolean(backgroundAudio?.pauseForSpeech?.());
  if (speaking === false) {
    void backgroundAudio?.resumeAfterSpeech?.();
    return true;
  }
  return false;
}
