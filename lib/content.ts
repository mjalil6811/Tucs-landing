/**
 * Datos que NO dependen del idioma: modelo, números, imágenes, códigos.
 * Los textos están en los diccionarios: lib/i18n/es.ts y lib/i18n/en.ts.
 * Las specs del vehículo son reales (modelo SANDI SD7500-KKDZK-1, "EVOTUC City 7500").
 * No incluir precios.
 */

/* --------------------------------- Vehículo -------------------------------- */

export const vehicleModel = "SD7500-KKDZK-1";
/** Autonomía certificada por el fabricante (km). */
export const vehicleRangeKm = 221;

/* ------------------------------- Formulario -------------------------------- */

/**
 * Códigos del select "Me interesa". Se usan en analytics y en la
 * preselección desde otros CTA (?interes=<código>#contacto).
 * Las etiquetas visibles están en cada diccionario (contact.interests).
 */
export const interests = [
  "vehiculos",
  "leasing",
  "flota",
  "delivery",
  "operar_ciudad",
  "fleet",
  "city",
  "indefinido",
] as const;

export type Interest = (typeof interests)[number];

export function isInterest(value: string | null): value is Interest {
  return !!value && (interests as readonly string[]).includes(value);
}

/* ------------------------------ Casos de uso ------------------------------- */

export type UseCaseIcon = "passengers" | "delivery" | "cargo" | "fleet" | "city" | "tourism";

/** Datos fijos de cada caso de uso; los textos van en el diccionario (mismo `id`). */
export const useCaseMedia = {
  pasajeros: { icon: "passengers", interest: "vehiculos", image: "/images/catalogo/evotuc-city.png", fit: "contain" },
  delivery: { icon: "delivery", interest: "delivery", image: "/images/catalogo/evotuc-reparto.png", fit: "contain" },
  carga: { icon: "cargo", interest: "vehiculos", image: "/images/catalogo/evotuc-carga.png", fit: "contain" },
  // Foto con fondo (no recortada): llena la caja en vez de flotar en el medio.
  flotas: { icon: "fleet", interest: "flota", image: "/images/catalogo/evotuc-flota.png", fit: "cover" },
  ciudades: { icon: "city", interest: "operar_ciudad", image: "/images/catalogo/evotuc-mini.png", fit: "contain" },
  turismo: { icon: "tourism", interest: "vehiculos", image: "/images/catalogo/evotuc-paseo.png", fit: "contain" },
} as const satisfies Record<
  string,
  { icon: UseCaseIcon; interest: Interest; image: string; fit: "contain" | "cover" }
>;

export type UseCaseId = keyof typeof useCaseMedia;

/* ------------------------------- Inversores -------------------------------- */

export type InvestorModelId = "compra" | "fleet" | "city";

/** Opción del formulario que preselecciona cada modelo de inversión. */
export const investorInterest = {
  compra: "vehiculos",
  fleet: "fleet",
  city: "city",
} as const satisfies Record<InvestorModelId, Interest>;

/* ---------------------------- Ciudades y stats ----------------------------- */

/** Parque EVOTUC en operación (en alianza con GOU). Etiquetas en el diccionario. */
export const cityStatValues = [25, 100] as const;

/** Stats de producto del modelo SD7500-KKDZK-1. Etiquetas en el diccionario. */
export const productStats = [
  { value: 100, suffix: "%" },
  { value: 0, suffix: " L" },
  { value: vehicleRangeKm, suffix: " km" },
  { value: 72, suffix: " km/h" },
] as const;
