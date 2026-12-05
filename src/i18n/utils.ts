import { ui, defaultLang, type Lang } from "./ui";

// Turns Astro.currentLocale (string | undefined) into a safe Lang.
export function getLang(locale: string | undefined): Lang {
  return locale !== undefined && locale in ui ? (locale as Lang) : defaultLang;
}

// Returns the whole typed dictionary for a language.
export function getTranslations(lang: Lang) {
  return ui[lang];
}