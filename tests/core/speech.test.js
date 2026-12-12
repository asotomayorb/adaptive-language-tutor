import test from "node:test";
import assert from "node:assert/strict";
import { createSpeechController, isSafariIOS } from "../../src/core/speech.js";

function makeSpeech() {
  const spoken = [];
  return {
    spoken, speaking:false, pending:false, paused:false,
    getVoices:() => [{ lang:"it-IT", name:"Italian" }],
    speak(utterance) { spoken.push(utterance); this.speaking = true; },
    cancel() { this.speaking = false; this.pending = false; },
    resume() {}, pause() { this.paused = true; }
  };
}
class Utterance { constructor(text) { this.text = text; } }

test("OFF blocks both automatic and manual speech requests", () => {
  const synthesis = makeSpeech();
  const storage = { getItem:() => "true", setItem() {} };
  const controller = createSpeechController({ synthesis, Utterance, storage });
  controller.setEnabled(false);
  assert.equal(controller.speak("ciao", "it-IT").spoken, false);
  assert.equal(controller.speak("ciao", "it-IT", { automatic:true }).spoken, false);
  assert.equal(controller.speakSequence([{ text:"ciao", locale:"it-IT" }]).spoken, false);
  assert.equal(synthesis.spoken.length, 0);
});

test("ON allows manual and automatic speech", () => {
  const synthesis = makeSpeech();
  const storage = { getItem:() => "false", setItem() {} };
  const controller = createSpeechController({ synthesis, Utterance, storage });
  controller.setEnabled(true);
  assert.equal(controller.speak("ciao", "it-IT").spoken, true);
  assert.equal(synthesis.spoken.length, 1);
});

test("legacy music-linked volume is ignored and TTS starts at 90 percent", () => {
  const synthesis = makeSpeech();
  const values = new Map([["adaptive-language-tutor.audio.speech-volume.v1","0.12"]]);
  const storage = { getItem:key => values.get(key) ?? null, setItem:(key,value) => values.set(key,value) };
  const controller = createSpeechController({ synthesis, Utterance, storage });
  assert.equal(controller.volume, 0.9);
  controller.speak("ciao", "it-IT");
  assert.equal(synthesis.spoken[0].volume, 0.9);
});

test("TTS volume remains independently adjustable", () => {
  const synthesis = makeSpeech();
  const controller = createSpeechController({
    synthesis, Utterance, storage:{ getItem:() => null, setItem() {} }
  });
  assert.equal(controller.volume, 0.9);
  controller.speak("ciao", "it-IT");
  assert.equal(synthesis.spoken[0].volume, 0.9);
  controller.setVolume(0.75);
  controller.speak("grazie", "it-IT");
  assert.equal(synthesis.spoken[1].volume, 0.75);
});

test("speech sequences continue through all utterances without external playback lifecycle hooks", () => {
  const synthesis = makeSpeech();
  const controller = createSpeechController({
    synthesis, Utterance, storage:{ getItem:() => null, setItem() {} }
  });
  controller.speakSequence([{text:"ciao",locale:"it-IT"},{text:"grazie",locale:"it-IT"}]);
  assert.equal(synthesis.spoken.length, 1);
  synthesis.spoken[0].onend();
  assert.equal(synthesis.spoken.length, 2);
  synthesis.spoken[1].onend();
});


test("Safari on iPhone uses a slower, steady Italian pronunciation rate", () => {
  const synthesis = makeSpeech();
  const controller = createSpeechController({
    synthesis, Utterance, storage:{ getItem:() => null, setItem() {} },
    userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.7 Mobile/15E148 Safari/604.1"
  });
  controller.speak("Buongiorno, come stai?", "it-IT");
  assert.equal(synthesis.spoken[0].rate, 0.84);
  assert.equal(synthesis.spoken[0].pitch, 1);
  assert.equal(isSafariIOS("Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Version/18 Safari/604.1"), true);
  assert.equal(isSafariIOS("Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 CriOS/130.0 Mobile Safari/604.1"), false);
});

test("Chrome keeps its existing default TTS rate", () => {
  const synthesis = makeSpeech();
  const controller = createSpeechController({
    synthesis, Utterance, storage:{ getItem:() => null, setItem() {} },
    userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 CriOS/130.0 Mobile Safari/604.1"
  });
  controller.speak("Buongiorno", "it-IT");
  assert.equal(synthesis.spoken[0].rate, 1);
});


test("prefers an enhanced voice for the exact Italian locale when available", async () => {
  const { findVoiceForLocale } = await import("../../src/core/speech.js");
  const basic = { name:"Italian compact", lang:"it-IT", localService:true };
  const enhanced = { name:"Alice (Enhanced)", lang:"it-IT", localService:true };
  assert.equal(findVoiceForLocale([basic, enhanced], "it-IT"), enhanced);
});


test("speech sequence reports one continuous speaking interval", () => {
  const synthesis = makeSpeech();
  const statuses = [];
  const controller = createSpeechController({
    synthesis, Utterance, onStatus:status => statuses.push(status),
    storage:{ getItem:() => null, setItem() {} }
  });
  controller.speakSequence([{text:"ciao",locale:"it-IT"},{text:"grazie",locale:"it-IT"}]);
  assert.equal(statuses.filter(status => status.speaking === true).length, 1);
  assert.equal(statuses.filter(status => status.speaking === false).length, 0);
  synthesis.spoken[0].onend();
  assert.equal(statuses.filter(status => status.speaking === false).length, 0);
  synthesis.spoken[1].onend();
  assert.equal(statuses.filter(status => status.speaking === false).length, 1);
});
