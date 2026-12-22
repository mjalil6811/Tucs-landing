/**
 * Datos que NO dependen del idioma: modelos, números, imágenes, códigos.
 * Los textos están en los diccionarios: lib/i18n/es.ts y lib/i18n/en.ts.
 * Specs tomadas de las fichas públicas del fabricante (Langfang Sandi) de los
 * tres modelos que vende EVOTUC. No incluir precios.
 */

/* --------------------------------- Modelos --------------------------------- */

/**
 * Los tres modelos a la venta. Los textos (nombre, specs, alt) van en el
 * diccionario, en `vehicle.models`, con el mismo `id`.
 */
export const vehicleModels = [
  {
    id: "city",
    code: "SD7500-KKDZK-2",
    images: ["/images/modelos/city-7500-1.jpg", "/images/modelos/city-7500-2.jpg", "/images/modelos/city-7500-3.jpg"],
  },
  {
    id: "caja",
    code: "SD7500-KYDZH-3",
    images: [
      "/images/modelos/cargo-caja-abierta-1.jpg",
      "/images/modelos/cargo-caja-abierta-2.jpg",
      "/images/modelos/cargo-caja-abierta-3.jpg",
    ],
  },
  {
    id: "furgon",
    code: "SD7500-KYDZH-2",
    images: ["/images/modelos/cargo-furgon-1.jpg", "/images/modelos/cargo-furgon-2.jpg", "/images/modelos/cargo-furgon-3.jpg"],
  },
] as const;

export type VehicleModelId = (typeof vehicleModels)[number]["id"];

/** Modelo principal (pasajeros): el que muestran el hero y las stats. */
export const vehicleModel = vehicleModels[0].code;
/** Autonomía del EVO-Pasajeros según fabricante: carga completa, a 50 km/h. */
export const vehicleRangeKm = 160;

/* ------------------------------- Formulario -------------------------------- */

/**
 * Códigos del select "Me interesa". Se usan en analytics y en la
 * preselección desde otros CTA (?interes=<código>#contacto).
 * Las etiquetas visibles están en cada diccionario (contact.interests).
 */
export const interests = [
  "vehiculos",
  "flota",
  "delivery",
  "fleet",
  "city",
  "indefinido",
] as const;

export type Interest = (typeof interests)[number];

/** Opciones del formulario en cada página (la primera queda preseleccionada). */
export const mainInterests = ["vehiculos", "flota", "delivery", "indefinido"] as const satisfies readonly Interest[];
export const partnerInterests = ["fleet", "city", "vehiculos", "indefinido"] as const satisfies readonly Interest[];

export function isInterest(value: string | null): value is Interest {
  return !!value && (interests as readonly string[]).includes(value);
}

/* ------------------------------ Casos de uso ------------------------------- */

export type UseCaseIcon = "passengers" | "delivery" | "cargo" | "fleet" | "city" | "tourism";

/** Datos fijos de cada caso de uso; los textos van en el diccionario (mismo `id`). */
export const useCaseMedia = {
  pasajeros: { icon: "passengers", interest: "vehiculos", image: "/images/modelos/city-7500-1.jpg", fit: "cover" },
  delivery: { icon: "delivery", interest: "delivery", image: "/images/modelos/cargo-furgon-1.jpg", fit: "cover" },
  carga: { icon: "cargo", interest: "vehiculos", image: "/images/modelos/cargo-caja-abierta-1.jpg", fit: "cover" },
  // Foto con fondo (no recortada): llena la caja en vez de flotar en el medio.
  flotas: { icon: "fleet", interest: "flota", image: "/images/modelos/cargo-furgon-4.jpg", fit: "cover" },
  ciudades: { icon: "city", interest: "flota", image: "/images/modelos/city-7500-4.jpg", fit: "cover" },
  turismo: { icon: "tourism", interest: "vehiculos", image: "/images/modelos/city-7500-3.jpg", fit: "cover" },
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

/** Stats de producto del EVO-Pasajeros (SD7500-KKDZK-2). Etiquetas en el diccionario. */
export const productStats = [
  { value: 100, suffix: "%" },
  { value: 0, suffix: " L" },
  { value: vehicleRangeKm, suffix: " km" },
  { value: 72, suffix: " km/h" },
] as const;
