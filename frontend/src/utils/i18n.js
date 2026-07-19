import en from "../i18n/en.js";
import hi from "../i18n/hi.js";
import es from "../i18n/es.js";
import fr from "../i18n/fr.js";

const dictionaries = { en, hi, es, fr };
let currentLang = localStorage.getItem("lang") || "en";

export function currentLanguage() {
  return currentLang;
}

export function t(key) {
  return dictionaries[currentLang]?.[key] || dictionaries.en[key] || key;
}

export function setLanguage(lang) {
  if (!dictionaries[lang]) return;
  currentLang = lang;
  localStorage.setItem("lang", lang);
  applyTranslations();
}

export function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
}
