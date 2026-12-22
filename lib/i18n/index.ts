import type { Locale } from "./config";
import { es, type Dictionary } from "./es";
import { en } from "./en";

export * from "./config";
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { es, en };

/** Textos del sitio en un idioma. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
