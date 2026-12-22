/**
 * Idiomas del sitio.
 * - Español es el idioma por defecto y vive en la raíz: /, /privacidad
 * - Inglés vive bajo /en: /en, /en/privacidad
 * Para sumar un idioma: agregarlo a `locales`, crear su diccionario en
 * lib/i18n/<código>.ts y registrarlo en lib/i18n/index.ts.
 */
export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** Atributo lang del <html>. */
export const htmlLang: Record<Locale, string> = { es: "es-AR", en: "en" };
/** Locale de Open Graph. */
export const ogLocale: Record<Locale, string> = { es: "es_AR", en: "en_US" };
/** Código hreflang para Google. */
export const hreflang: Record<Locale, string> = { es: "es-AR", en: "en" };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Ruta pública de una página en un idioma.
 * localePath("es", "/privacidad") → "/privacidad"
 * localePath("en", "/privacidad") → "/en/privacidad"
 * localePath("en", "/")           → "/en"
 */
export function localePath(locale: Locale, path = "/"): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Link a una sección de la home: homeAnchor("en", "contacto") → "/en#contacto". */
export function homeAnchor(locale: Locale, anchor: string): string {
  return `${localePath(locale, "/")}#${anchor}`;
}
