export const SOURCE_LANGUAGE = Object.freeze({ id:"es", label:"Español", locale:"es-CL" });
export const TARGET_LANGUAGE = Object.freeze({ id:"it-IT", code:"it", label:"Italiano", locale:"it-IT", flag:"🇮🇹" });
export const LANGUAGE_PAIR = Object.freeze({ source:SOURCE_LANGUAGE, target:TARGET_LANGUAGE });
export function isTargetLanguageLocale(locale) {
  const normalized = String(locale || "").trim().toLowerCase();
  return normalized === TARGET_LANGUAGE.locale.toLowerCase() || normalized === TARGET_LANGUAGE.code;
}
