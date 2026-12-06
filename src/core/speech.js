const DEFAULT_PREFERENCE_KEY = "adaptive-language-tutor.audio.auto";
const SPEECH_VOLUME_KEY = "adaptive-language-tutor.audio.speech-volume.v1";
const DEFAULT_SPEECH_VOLUME = 0.9;
const DEFAULT_SPEECH_RATE = 1;

export function isSafariIOS(userAgent = globalThis.navigator?.userAgent || "", platform = globalThis.navigator?.platform || "", maxTouchPoints = globalThis.navigator?.maxTouchPoints || 0) {
  const iosDevice = /iPhone|iPad|iPod/i.test(userAgent) || (platform === "MacIntel" && maxTouchPoints > 1);
  const safariBrowser = /Safari/i.test(userAgent) && !/(CriOS|FxiOS|EdgiOS|OPiOS)/i.test(userAgent);
  return iosDevice && safariBrowser;
}

export function findVoiceForLocale(voices, locale) {
  if (!Array.isArray(voices) || !locale) return null;
  const wanted = String(locale).toLowerCase();
  const language = wanted.split("-")[0];
  const exact = voices.filter(voice => String(voice.lang || "").toLowerCase() === wanted);
  const languageMatches = exact.length ? exact : voices.filter(voice => {
    const voiceLanguage = String(voice.lang || "").toLowerCase();
    return voiceLanguage === language || voiceLanguage.startsWith(language + "-");
  });
  return languageMatches
    .map((voice, index) => {
      const name = String(voice.name || "").toLowerCase();
      const quality = /enhanced|premium|natural|neural|siri/.test(name) ? 4 : 0;
      const local = voice.localService === true ? 2 : 0;
      const compactPenalty = /compact|basic/.test(name) ? -2 : 0;
      return { voice, score:quality + local + compactPenalty, index };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)[0]?.voice || null;
}

export function createSpeechController({
  synthesis = globalThis.speechSynthesis,
  Utterance = globalThis.SpeechSynthesisUtterance,
  storage = globalThis.localStorage,
  onStatus = () => {},
  preferenceKey = DEFAULT_PREFERENCE_KEY,
  userAgent = globalThis.navigator?.userAgent || "",
  platform = globalThis.navigator?.platform || "",
  maxTouchPoints = globalThis.navigator?.maxTouchPoints || 0,
  rate = isSafariIOS(userAgent, platform, maxTouchPoints) ? 0.84 : DEFAULT_SPEECH_RATE
} = {}) {
  const supported = Boolean(synthesis && typeof synthesis.speak === "function" && Utterance);
  const findVoice = locale => {
    try { return findVoiceForLocale(synthesis?.getVoices?.() || [], locale); } catch { return null; }
  };
  let enabled = true;
  let volume = DEFAULT_SPEECH_VOLUME;
  try {
    const storedVolume = storage?.getItem(SPEECH_VOLUME_KEY);
    if (storedVolume !== null && storedVolume !== undefined && storedVolume !== "") {
      const parsedVolume = Number(storedVolume);
      if (Number.isFinite(parsedVolume)) volume = Math.max(0, Math.min(1, parsedVolume));
    }
  } catch {}
  let pendingRequest = null;
  let listeningForVoices = false;
  let voiceWaitTimer = null;
  let playbackGeneration = 0;
  try { enabled = storage?.getItem(preferenceKey) !== "false"; } catch {}

  function getVoices() {
    try { return synthesis?.getVoices?.() || []; } catch { return []; }
  }

  function cancelActivePlayback() {
    if (!synthesis) return;
    if (synthesis.speaking || synthesis.pending || synthesis.paused) {
      try { synthesis.cancel?.(); } catch {}
    }
  }
  function flushPendingRequest(forceSystemLocale = false) {
    if (!pendingRequest) return;
    const voices = getVoices();
    if (!voices.length && !forceSystemLocale) return;
    const request = pendingRequest;
    pendingRequest = null;
    if (voiceWaitTimer) clearTimeout(voiceWaitTimer);
    voiceWaitTimer = null;
    if (request.type === "single") speak(request.text, request.locale, { ...request.options, allowSystemVoice:true });
    else speakSequence(request.segments, { ...request.options, allowSystemVoice:true });
  }
  function waitForVoices(request) {
    if (getVoices().length) return false;
    pendingRequest = request;
    if (!listeningForVoices) {
      listeningForVoices = true;
      if (typeof synthesis?.addEventListener === "function") {
        synthesis.addEventListener("voiceschanged", flushPendingRequest);
      } else if (synthesis) {
        const previous = synthesis.onvoiceschanged;
        synthesis.onvoiceschanged = event => {
          try { previous?.call(synthesis, event); } catch {}
          flushPendingRequest();
        };
      }
    }
    if (!voiceWaitTimer) voiceWaitTimer = setTimeout(() => flushPendingRequest(true), 900);
    return true;
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    try { storage?.setItem(preferenceKey, String(enabled)); } catch {}
    if (!enabled) { playbackGeneration += 1; pendingRequest = null; if (voiceWaitTimer) clearTimeout(voiceWaitTimer); voiceWaitTimer = null; cancelActivePlayback(); }
    onStatus({ enabled, supported, speaking:false, paused:false });
    return enabled;
  }

  function createUtterance(text, locale, onEnd, onBoundary, reportStatus = true, isCurrent = () => true) {
    const utterance = new Utterance(String(text || "").trim());
    utterance.volume = volume;
    utterance.rate = rate;
    utterance.pitch = 1;
    if (locale) utterance.lang = locale;
    let voices = [];
    try { voices = synthesis.getVoices?.() || []; } catch {}
    const voice = findVoiceForLocale(voices, locale);
    if (voice) onStatus({ enabled, supported });
    if (voice) utterance.voice = voice;
    else if (locale) onStatus({ enabled, supported, fallback: true, locale });
    utterance.onerror = () => { if (reportStatus && isCurrent()) onStatus({ enabled, supported, error:true, locale, speaking:false, paused:false }); onEnd?.(); };
    utterance.onboundary = event => onBoundary?.(event);
    utterance.onend = () => { if (reportStatus && isCurrent()) onStatus({ enabled, supported, speaking:false, paused:false }); onEnd?.(); };
    return utterance;
  }

  function speak(text, locale, { automatic = false, onEnd, onBoundary, allowSystemVoice = false } = {}) {
    const phrase = String(text || "").trim();
    if (!phrase || !supported || !enabled) return { spoken: false, reason: enabled ? "unavailable" : "disabled" };
    const generation = ++playbackGeneration;
    // Always set utterance.lang; when no Voice object is exposed, let the OS TTS
    // engine resolve that explicit locale rather than suppressing playback.
    if (locale && !getVoices().length && !allowSystemVoice) {
      if (waitForVoices({ type:"single", text:phrase, locale, options:{ automatic, onEnd, onBoundary } })) {
        onStatus({ enabled, supported, speaking:false, paused:false, waitingForVoices:true, locale });
        return { spoken:true, pending:true };
      }
    }
    // On Android, the system TTS engine may provide a locale on demand even
    // when Chrome does not expose a matching Voice object. Keep utterance.lang
    // explicit and let the OS select that language instead of suppressing audio.
    pendingRequest = null;
    const guardedEnd = () => { if (generation === playbackGeneration) onEnd?.(); };
    const guardedBoundary = event => { if (generation === playbackGeneration) onBoundary?.(event); };
    try {
      cancelActivePlayback();
      synthesis.resume?.();
      try {
        const audioSession = globalThis.navigator?.audioSession;
        if (audioSession && audioSession.type !== "playback") audioSession.type = "playback";
      } catch {}
      onStatus({ enabled, supported, speaking:true, paused:false, locale });
      synthesis.speak(createUtterance(phrase, locale, guardedEnd, guardedBoundary, true, () => generation === playbackGeneration));
      return { spoken: true };
    } catch (error) {
      onStatus({ enabled, supported, error:true, locale, speaking:false, paused:false });
      return { spoken:false, reason:"playback-error" };
    }
  }

  function speakSequence(segments, { automatic = false, allowSystemVoice = false } = {}) {
    const requested = (Array.isArray(segments) ? segments : [])
      .filter(item => item && String(item.text || "").trim() && item.locale);
    if (!requested.length || !supported || !enabled) {
      return { spoken:false, reason:!enabled ? "disabled" : requested.length ? "unavailable" : "empty" };
    }
    const generation = ++playbackGeneration;
    const voices = getVoices();
    if (!voices.length && !allowSystemVoice && waitForVoices({ type:"sequence", segments:requested, options:{ automatic } })) {
      onStatus({ enabled, supported, speaking:false, paused:false, waitingForVoices:true, locale:requested[0].locale });
      return { spoken:true, pending:true };
    }
    pendingRequest = null;
    try {
      cancelActivePlayback();
      synthesis.resume?.();
      try {
        const audioSession = globalThis.navigator?.audioSession;
        if (audioSession && audioSession.type !== "playback") audioSession.type = "playback";
      } catch {}
      let index = 0;
      const speakNext = () => {
        if (generation !== playbackGeneration || !enabled) return;
        const item = requested[index++];
        if (!item) { onStatus({ enabled, supported, speaking:false, paused:false }); return; }
        const utterance = createUtterance(item.text, item.locale, speakNext, undefined, false);
        synthesis.speak(utterance);
      };
      onStatus({ enabled, supported, speaking:true, paused:false, locale:requested[0].locale });
      speakNext();
      return { spoken:true, count:requested.length };
    } catch (error) {
      onStatus({ enabled, supported, error:true, speaking:false, paused:false });
      return { spoken:false, reason:"playback-error" };
    }
  }

  function pause() {
    if (!supported || typeof synthesis.pause !== "function") return false;
    try { synthesis.pause(); onStatus({ enabled, supported, speaking:true, paused:true }); return true; } catch { return false; }
  }

  function resume() {
    if (!supported || typeof synthesis.resume !== "function") return false;
    try { synthesis.resume(); onStatus({ enabled, supported, speaking:true, paused:false }); return true; } catch { return false; }
  }

  function stop() { playbackGeneration += 1; pendingRequest = null; if (voiceWaitTimer) clearTimeout(voiceWaitTimer); voiceWaitTimer = null; cancelActivePlayback(); onStatus({ enabled, supported, speaking:false, paused:false }); }

  onStatus({ enabled, supported });
  return {
    supported,
    get enabled() { return enabled; },
    setEnabled,
    setVolume(value) {
      const numeric = Number(value);
      volume = Number.isFinite(numeric) ? Math.max(0, Math.min(1, numeric)) : 0;
      try { storage?.setItem(SPEECH_VOLUME_KEY, String(volume)); } catch {}
      return volume;
    },
    get volume() { return volume; },
    speak,
    speakSequence,
    pause,
    resume,
    get paused() { return Boolean(synthesis?.paused); },
    get speaking() { return Boolean(synthesis?.speaking); },
    stop,
    findVoice: locale => { try { return findVoiceForLocale(synthesis?.getVoices?.() || [], locale); } catch { return null; } }
  };
}
