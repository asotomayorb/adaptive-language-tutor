import test from "node:test";
import assert from "node:assert/strict";
import { createSpeechController } from "../../src/core/speech.js";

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
