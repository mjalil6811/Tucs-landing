import { defaultLocale, hreflang, localePath, locales } from "./config";

/** Links alternativos por idioma (hreflang) de una ruta, para metadata y sitemap. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [hreflang[l], localePath(l, path)])),
    "x-default": localePath(defaultLocale, path),
  };
}
