// Pedagogical dependency registry for every A1 topic.
// New topics must be registered here before their content is considered ready.
export const CURRICULUM_CONCORDANCE = Object.freeze([
  { unit:1, category:"grammar", index:0, title:"Pronombres y ser/estar", introduces:["subject-pronouns","essere-present","stare-present","gender-number"], requires:["subject-pronouns","essere-present","stare-present","gender-number"], explainsBeforeExamples:["subject-pronouns","essere-present","stare-present","gender-number"], auditStatus:"ready" },
  { unit:1, category:"expressions", index:0, title:"Saludos y despedidas", introduces:["greeting-register"], requires:[], auditStatus:"ready" },
  { unit:1, category:"expressions", index:1, title:"Decir el nombre", introduces:["reflexive-pronouns","chiamarsi-present"], requires:["subject-pronouns","reflexive-pronouns","chiamarsi-present"], explainsBeforeExamples:["reflexive-pronouns","chiamarsi-present"], auditStatus:"ready" },
  { unit:1, category:"expressions", index:2, title:"Cómo estás", introduces:["state-questions"], requires:["subject-pronouns","stare-present","state-questions"], explainsBeforeExamples:["state-questions"], auditStatus:"ready" },

  { unit:2, category:"grammar", index:1, title:"Artículos y concordancia", introduces:["definite-indefinite-articles","article-agreement"], requires:["gender-number","definite-indefinite-articles","article-agreement"], explainsBeforeExamples:["definite-indefinite-articles","article-agreement"], auditStatus:"ready" },
  { unit:2, category:"grammar", index:2, title:"Artículos y adjetivos", introduces:["adjective-agreement"], requires:["definite-indefinite-articles","article-agreement","gender-number","adjective-agreement"], explainsBeforeExamples:["adjective-agreement"], auditStatus:"ready" },
  { unit:2, category:"grammar", index:8, title:"Avere: expresar edad y posesión", introduces:["avere-present","basic-cardinal-numbers","age-elision"], requires:["subject-pronouns","avere-present","basic-cardinal-numbers","age-elision"], explainsBeforeExamples:["avere-present","basic-cardinal-numbers","age-elision"], auditStatus:"ready" },
  { unit:2, category:"vocabulary", index:1, title:"Familia", introduces:["possessives-family"], requires:["definite-indefinite-articles","adjective-agreement","possessives-family"], explainsBeforeExamples:["possessives-family"], auditStatus:"ready" },
  { unit:2, category:"vocabulary", index:2, title:"Profesiones", introduces:["profession-gender-forms","profession-zero-article"], requires:["definite-indefinite-articles","gender-number","profession-gender-forms","profession-zero-article"], explainsBeforeExamples:["profession-gender-forms","profession-zero-article"], auditStatus:"ready" },
  { unit:2, category:"expressions", index:3, title:"Edad y procedencia", introduces:["venire-present","origin-expressions","quanti-question","di-da-contractions"], requires:["subject-pronouns","avere-present","essere-present","basic-cardinal-numbers","venire-present","origin-expressions","quanti-question","di-da-contractions"], explainsBeforeExamples:["venire-present","origin-expressions","quanti-question","di-da-contractions"], auditStatus:"ready" },

  { unit:3, category:"grammar", index:3, title:"Presente habitual", introduces:["regular-present","infinitive-conjugation","basic-location-preposition-in","ogni-quantifier"], requires:["subject-pronouns","basic-cardinal-numbers","regular-present","infinitive-conjugation","basic-location-preposition-in","ogni-quantifier"], explainsBeforeExamples:["regular-present","infinitive-conjugation","basic-location-preposition-in","ogni-quantifier"], auditStatus:"ready" },
  { unit:3, category:"grammar", index:9, title:"Fare y andare: verbos frecuentes", introduces:["fare-andare-present","routine-prepositions"], requires:["subject-pronouns","regular-present","basic-cardinal-numbers","basic-location-preposition-in","fare-andare-present","routine-prepositions"], explainsBeforeExamples:["fare-andare-present","routine-prepositions"], auditStatus:"ready" },
  { unit:3, category:"grammar", index:4, title:"Pasado (passato prossimo)", introduces:["past-participle","passato-prossimo-auxiliaries"], requires:["avere-present","essere-present","regular-present","basic-cardinal-numbers","routine-prepositions","past-participle","passato-prossimo-auxiliaries"], explainsBeforeExamples:["past-participle","passato-prossimo-auxiliaries"], auditStatus:"ready" },
  { unit:3, category:"grammar", index:5, title:"Futuro simple", introduces:["future-simple"], requires:["subject-pronouns","infinitive-conjugation","basic-location-preposition-in","future-simple"], explainsBeforeExamples:["future-simple"], auditStatus:"ready" },
  { unit:3, category:"vocabulary", index:3, title:"Rutinas y lugares", introduces:["daily-routine-vocabulary","svegliarsi-reflexive","routine-location-prepositions"], requires:["regular-present","fare-andare-present","reflexive-pronouns","basic-cardinal-numbers","svegliarsi-reflexive","routine-prepositions","routine-location-prepositions"], explainsBeforeExamples:["svegliarsi-reflexive","routine-location-prepositions"], auditStatus:"ready" },
  { unit:3, category:"expressions", index:4, title:"Rutinas diarias", introduces:["routine-sequencing"], requires:["regular-present","fare-andare-present","svegliarsi-reflexive","basic-cardinal-numbers","routine-prepositions","routine-location-prepositions","routine-sequencing"], explainsBeforeExamples:["routine-sequencing"], auditStatus:"ready" },

  { unit:4, category:"grammar", index:6, title:"Cantidades y artículos", introduces:["partitive-articles"], requires:["definite-indefinite-articles","article-agreement","partitive-articles"], explainsBeforeExamples:["partitive-articles"], auditStatus:"ready" },
  { unit:4, category:"vocabulary", index:7, title:"Números cardinales y ordinales", introduces:["cardinal-numbers","ordinal-numbers"], requires:["basic-cardinal-numbers","cardinal-numbers","ordinal-numbers"], explainsBeforeExamples:["cardinal-numbers","ordinal-numbers"], auditStatus:"ready" },
  { unit:4, category:"vocabulary", index:5, title:"Comida y productos", introduces:["food-vocabulary"], requires:["partitive-articles","definite-indefinite-articles"], auditStatus:"ready" },
  { unit:4, category:"expressions", index:6, title:"Pedir en un café", introduces:["cafe-polite-requests","per-preposition"], requires:["cafe-polite-requests","per-preposition"], explainsBeforeExamples:["cafe-polite-requests","per-preposition"], auditStatus:"ready" },

  { unit:5, category:"vocabulary", index:0, title:"Países e idiomas", introduces:["countries-nationalities-languages"], requires:["gender-number","adjective-agreement"], auditStatus:"ready" },
  { unit:5, category:"vocabulary", index:6, title:"Ciudad y transporte", introduces:["city-transport-vocabulary"], requires:["gender-number","definite-indefinite-articles","city-transport-vocabulary"], explainsBeforeExamples:["city-transport-vocabulary"], auditStatus:"ready" },
  { unit:5, category:"grammar", index:7, title:"Preposiciones de lugar", introduces:["prepositions-of-place","articulated-prepositions"], requires:["basic-location-preposition-in","routine-prepositions","di-da-contractions","city-transport-vocabulary","prepositions-of-place","articulated-prepositions"], explainsBeforeExamples:["prepositions-of-place","articulated-prepositions"], auditStatus:"ready" },
  { unit:5, category:"expressions", index:8, title:"Ubicación e indicaciones", introduces:["location-questions","dove-e-contraction","direction-imperative","direction-expressions"], requires:["city-transport-vocabulary","prepositions-of-place","essere-present","location-questions","dove-e-contraction","direction-imperative","direction-expressions"], explainsBeforeExamples:["location-questions","dove-e-contraction","direction-imperative","direction-expressions"], auditStatus:"ready" },
  { unit:5, category:"expressions", index:9, title:"Ayuda y necesidades", introduces:["potere-present","modal-infinitive-construction","avere-bisogno-di","infinitive-clitic-pronouns","help-expressions"], requires:["subject-pronouns","avere-present","di-da-contractions","prepositions-of-place","location-questions","direction-imperative","potere-present","modal-infinitive-construction","avere-bisogno-di","infinitive-clitic-pronouns","help-expressions"], explainsBeforeExamples:["potere-present","modal-infinitive-construction","avere-bisogno-di","infinitive-clitic-pronouns","help-expressions"], auditStatus:"ready" },

  { unit:6, category:"vocabulary", index:4, title:"Días y fechas", introduces:["date-expressions"], requires:["cardinal-numbers","ordinal-numbers","definite-indefinite-articles","date-expressions"], explainsBeforeExamples:["date-expressions"], auditStatus:"ready" },
  { unit:6, category:"vocabulary", index:8, title:"Medidas y cantidades", introduces:["measurement-vocabulary"], requires:["cardinal-numbers","article-agreement","measurement-vocabulary"], explainsBeforeExamples:["measurement-vocabulary"], auditStatus:"ready" },
  { unit:6, category:"expressions", index:5, title:"La hora", introduces:["time-expressions","time-fractions"], requires:["cardinal-numbers","essere-present","routine-prepositions","time-expressions","time-fractions"], explainsBeforeExamples:["time-expressions","time-fractions"], auditStatus:"ready" },
  { unit:6, category:"expressions", index:7, title:"Precios y pagos", introduces:["costare-present","payment-vocabulary"], requires:["cardinal-numbers","regular-present","costare-present","payment-vocabulary"], explainsBeforeExamples:["costare-present","payment-vocabulary"], auditStatus:"ready" }
]);

export function validateCurriculumConcordance(actualTopics, registry = CURRICULUM_CONCORDANCE) {
  const issues = [];
  const pending = [];
  const seen = new Set();
  const introducedAt = new Map();

  registry.forEach((topic, position) => {
    const key = topic.unit + ":" + topic.category + ":" + topic.index;
    if (seen.has(key)) issues.push("Referencia duplicada: " + key);
    seen.add(key);
    if (!topic.title || !Array.isArray(topic.requires) || !Array.isArray(topic.introduces)) {
      issues.push("Registro incompleto: " + key);
    }
    const actual = actualTopics[position];
    if (!actual) {
      issues.push("Falta el tema en la aplicación: " + topic.title);
    } else if (actual.unit !== topic.unit || actual.category !== topic.category ||
      actual.index !== topic.index || actual.title !== topic.title) {
      issues.push("Orden o referencia no coincide en posición " + (position + 1) + ": se esperaba " + topic.title);
    }
    if (topic.auditStatus !== "ready") pending.push(topic.title);
    for (const concept of topic.requires || []) {
      const sourcePosition = introducedAt.get(concept);
      if (sourcePosition === undefined && topic.introduces.includes(concept)) {
        if (!(topic.explainsBeforeExamples || []).includes(concept)) {
          issues.push(topic.title + " debe explicar «" + concept + "» antes de sus ejemplos.");
        }
      } else if (sourcePosition === undefined) {
        issues.push(topic.title + " aplica «" + concept + "» antes de que esté explicado.");
      } else if (sourcePosition === position && !(topic.explainsBeforeExamples || []).includes(concept)) {
        issues.push(topic.title + " debe explicar «" + concept + "» antes de sus ejemplos.");
      }
    }
    for (const concept of topic.introduces || []) {
      if (introducedAt.has(concept)) issues.push("El concepto «" + concept + "» tiene más de una introducción inicial.");
      else introducedAt.set(concept, position);
    }
    for (const concept of topic.explainsBeforeExamples || []) {
      if (!(topic.introduces || []).includes(concept)) {
        issues.push(topic.title + " marca como explicación previa un concepto que no introduce: " + concept);
      }
    }
  });

  if (actualTopics.length !== registry.length) {
    issues.push("La aplicación tiene " + actualTopics.length + " temas y el registro contiene " + registry.length + ".");
  }
  return { valid:issues.length === 0, issues, pending };
}
