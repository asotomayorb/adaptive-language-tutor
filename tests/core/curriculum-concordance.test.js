import test from "node:test";
import assert from "node:assert/strict";
import { CURRICULUM_CONCORDANCE, validateCurriculumConcordance } from "../../src/core/curriculum-concordance.js";

test("all 29 A1 topics have a unique concordance record in curriculum order", () => {
  assert.equal(CURRICULUM_CONCORDANCE.length, 29);
  const result = validateCurriculumConcordance(CURRICULUM_CONCORDANCE);
  assert.equal(result.valid, true, result.issues.join("\n"));
  assert.deepEqual(result.issues, []);
});

test("the name topic cannot precede the subject-pronoun explanation", () => {
  const reordered = [...CURRICULUM_CONCORDANCE];
  [reordered[0], reordered[2]] = [reordered[2], reordered[0]];
  const result = validateCurriculumConcordance(reordered);
  assert.equal(result.valid, false);
  assert.ok(result.issues.some(issue => issue.includes("Orden o referencia no coincide")));
});

test("a topic cannot apply a concept before its first explanation", () => {
  const withoutPronouns = CURRICULUM_CONCORDANCE.map((topic, index) =>
    index === 0 ? { ...topic, introduces:topic.introduces.filter(concept => concept !== "subject-pronouns") } : topic
  );
  const result = validateCurriculumConcordance(withoutPronouns, withoutPronouns);
  assert.equal(result.valid, false);
  assert.ok(result.issues.some(issue => issue.includes("subject-pronouns")));
});

test("topics without developed bodies remain explicitly pending a dependency audit", () => {
  const result = validateCurriculumConcordance(CURRICULUM_CONCORDANCE);
  assert.deepEqual(result.pending, [
    "Ciudad y transporte",
    "Preposiciones de lugar",
    "Ubicación e indicaciones",
    "Ayuda y necesidades"
  ]);
});

test("a topic must explain a newly introduced concept before its examples", () => {
  const incomplete = CURRICULUM_CONCORDANCE.map((topic, index) =>
    index === 0 ? { ...topic, explainsBeforeExamples:[] } : topic
  );
  const result = validateCurriculumConcordance(incomplete, incomplete);
  assert.equal(result.valid, false);
  assert.ok(result.issues.some(issue => issue.includes("debe explicar")));
});
