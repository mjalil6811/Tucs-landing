/**
 * ============================================================================
 *  EVOTUC · TOKENS DE MARCA (single source of truth)
 * ============================================================================
 *  Cambiá acá el nombre, contacto, colores, redes e IDs de tracking y se
 *  propaga a todo el sitio. NOMBRE DE TRABAJO: EVOTUC (placeholder swappeable).
 *
 *  - Para cambiar el nombre de la marca: editá `brand.name`.
 *  - Para cambiar la paleta: editá `colors` (también reflejados en
 *    tailwind.config.ts vía CSS variables en app/globals.css).
 *  - Para conectar formularios/tracking: completá las constantes de `integrations`.
 * ============================================================================
 */

export const brand = {
  /** NOMBRE DE TRABAJO — reemplazable en segundos desde acá. */
  name: "EVOTUC",
  /** Razón social / nombre legal (footer, privacidad, datos estructurados). */
  legalName: "GALPEDAL 2000 S.A.S.",
  /** CUIT de la razón social (Resolución IPJ Córdoba). */
  cuit: "30-71905600-4",
  /** Tagline corto de marca. */
  tagline: "Movilidad eléctrica que mueve tu negocio sin contaminar.",
  /** Descripción para SEO / Open Graph. */
  description:
    "Importamos y comercializamos vehículos 100% eléctricos para pasajeros, delivery y carga. Cero emisiones, menor costo por kilómetro y un modelo para que el vehículo sea tuyo. Aliado de GOU.",

  /** Dominio canónico para SEO (sin slash final). */
  url: "https://evotuc.com.ar",

  /** Contacto */
  email: "info@evotuc.com",
  /** WhatsApp en formato internacional sin "+" ni espacios (para wa.me). */
  whatsapp: "5493513902753",
  /** WhatsApp para mostrar al usuario. */
  whatsappDisplay: "+54 9 351 390 2753",
  /** Dirección física (footer). */
  // TODO VERIFICAR: abreviatura "Pulv.", altura y barrio/CP.
  address: "Pulv. Soldado Ramón Cabrera, Córdoba Capital, Argentina",

  /** Aliado de GOU. */
  partner: {
    name: "GOU",
    url: "https://gou.ar/",
  },

  /**
   * Redes sociales (dejá "" para ocultar). Vacías hasta crear las cuentas:
   * cuando existan, pegá la URL y aparecen solas en el footer y en el SEO.
   */
  social: {
    instagram: "",
    linkedin: "",
    facebook: "",
  },

  /**
   * Integraciones conectables.
   * - formspreeEndpoint: pegá tu endpoint de Formspree (https://formspree.io/f/xxxx)
   *   o dejá "" para que el form abra WhatsApp con el mensaje prearmado.
   * - ga4Id / metaPixelId: se cargan desde variables de entorno (en Vercel:
   *   Settings → Environment Variables), así se activan sin tocar código:
   *     NEXT_PUBLIC_GA4_ID        → "G-XXXXXXXXXX"
   *     NEXT_PUBLIC_META_PIXEL_ID → "1234567890"
   *   Si no están definidas, el script no se carga.
   */
  integrations: {
    formspreeEndpoint: "",
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  },

  /**
   * Paleta de marca (tokens). También expuestos como CSS variables en
   * app/globals.css y consumidos por tailwind.config.ts.
   */
  colors: {
    primary: "#6D28D9", // Violeta primario (guiño a GOU)
    primaryBright: "#8B5CF6", // Violeta brillante (gradientes / acentos)
    volt: "#C6F24E", // Lima eléctrica (CTAs y detalles — texto oscuro encima)
    ink: "#14101F", // Texto y secciones oscuras
    paper: "#FAF9FC", // Fondo claro
    muted: "#6B6478", // Texto secundario
  },
} as const;

/** Construye un link de wa.me con mensaje prearmado opcional. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${brand.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
