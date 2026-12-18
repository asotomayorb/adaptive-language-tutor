export function configureAudioSession(navigatorRef = globalThis.navigator) {
  const audioSession = navigatorRef?.audioSession;
  if (!audioSession) return false;
  try {
    if (audioSession.type !== "playback") audioSession.type = "playback";
    return audioSession.type === "playback";
  } catch {
    return false;
  }
}
