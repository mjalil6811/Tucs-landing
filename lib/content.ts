/**
 * Contenido editable de la landing (copy + datos).
 * Las specs del vehículo son reales (modelo SANDI SD7500-KKDZK-1, "EVOTUC City 7500").
 * No incluir precios.
 */

/**
 * Navegación (header desktop, menú mobile y footer).
 * Los href empiezan con "/" para que funcionen también desde otras páginas
 * (p. ej. /privacidad): en la home solo hacen scroll, sin recargar.
 */
export const navLinks = [
  { label: "Casos de uso", href: "/#casos-de-uso" },
  { label: "El vehículo", href: "/#el-vehiculo" },
  { label: "Para ciudades", href: "/#para-ciudades" },
  { label: "Contacto", href: "/#contacto" },
] as const;

/* ---------------------------------------------------------------------------
   Formulario de contacto (#contacto)
   --------------------------------------------------------------------------- */

/**
 * Opciones del select "Me interesa". El `value` es el código usado en
 * analytics y en la preselección desde otros CTA (?interes=<value>#contacto).
 */
export const interestOptions = [
  { value: "vehiculos", label: "Comprar vehículos" },
  { value: "leasing", label: "Leasing" },
  { value: "flota", label: "Flota" },
  { value: "delivery", label: "Delivery" },
  { value: "operar_ciudad", label: "Operar una ciudad" },
  { value: "fleet", label: "Fleet Partner" },
  { value: "city", label: "City Partner" },
  { value: "indefinido", label: "Todavía no lo sé" },
] as const;

export type Interest = (typeof interestOptions)[number]["value"];

/* ---------------------------------------------------------------------------
   Vehículo
   --------------------------------------------------------------------------- */

export const vehicleModel = "SD7500-KKDZK-1";
/** Autonomía certificada por el fabricante (km). */
export const vehicleRangeKm = 221;

export const trustChips = [
  "100% eléctrico",
  "Certificación UN38.3",
  "Garantía y repuestos en el país",
] as const;

export type UseCase = {
  id: string;
  icon: "passengers" | "delivery" | "cargo" | "fleet" | "city" | "tourism";
  title: string;
  copy: string;
  cta: string;
  /** Opción que queda preseleccionada en el formulario al tocar el CTA. */
  interest: Interest;
  image: string; // ruta en public/ (PNG con fondo transparente)
  alt: string;
};

export const useCases: UseCase[] = [
  {
    id: "pasajeros",
    icon: "passengers",
    title: "Pasajeros (B2C)",
    copy: "Sumate como conductor y volvete dueño de tu unidad y de tu tiempo, en alianza con GOU.",
    cta: "Quiero ser dueño",
    interest: "vehiculos",
    image: "/images/catalogo/evotuc-city.png",
    alt: "Triciclo eléctrico de pasajeros para B2C",
  },
  {
    id: "delivery",
    icon: "delivery",
    title: "Delivery y última milla",
    copy: "Reparto urbano silencioso, económico y sin emisiones. Ideal para comercios, farmacias y apps de envío.",
    cta: "Equipar mi reparto",
    interest: "delivery",
    image: "/images/catalogo/evotuc-reparto.png",
    alt: "Furgón eléctrico para delivery y última milla",
  },
  {
    id: "carga",
    icon: "cargo",
    title: "Carga liviana",
    copy: "Mové mercadería por la ciudad sin nafta y sin emisiones. Versiones de carga disponibles.",
    cta: "Ver versión carga",
    interest: "vehiculos",
    image: "/images/catalogo/evotuc-carga.png",
    alt: "Triciclo eléctrico de carga liviana",
  },
  {
    id: "flotas",
    icon: "fleet",
    title: "Flotas y empresas (B2B)",
    copy: "Equipá tu operación con unidades, repuestos y soporte. Financiación para flotas.",
    cta: "Cotizar flota",
    interest: "flota",
    image: "/images/catalogo/evotuc-flota.png",
    alt: "Flota de vehículos eléctricos EVOTUC",
  },
  {
    id: "ciudades",
    icon: "city",
    title: "Ciudades y operadores",
    copy: "Abrí una ciudad con un modelo ya probado. Activación en ~90 días.",
    cta: "Operar en mi ciudad",
    interest: "operar_ciudad",
    image: "/images/catalogo/evotuc-mini.png",
    alt: "Minicab eléctrico para operación en ciudades",
  },
  {
    id: "turismo",
    icon: "tourism",
    title: "Turismo y paseos",
    copy: "City tours y paseos eléctricos, silenciosos y sin humo. Ideal para municipios, hoteles y operadores turísticos.",
    cta: "Sumar turismo",
    interest: "vehiculos",
    image: "/images/catalogo/evotuc-paseo.png",
    alt: "Triciclo eléctrico para turismo y paseos",
  },
];

export type Spec = { label: string; value: string; unit?: string };

export const vehicleSpecs: Spec[] = [
  { label: "Autonomía", value: String(vehicleRangeKm), unit: "km" },
  { label: "Velocidad máx.", value: "72", unit: "km/h" },
  { label: "Potencia", value: "7,5", unit: "kW · 72V" },
  { label: "Capacidad", value: "3", unit: "pasajeros" },
  { label: "Batería litio", value: "76,8V / 168", unit: "Ah" },
  { label: "Pendiente máx.", value: "≥ 35", unit: "%" },
  { label: "Frenos", value: "Hidráulicos", unit: "20 m" },
  { label: "Controlador", value: "Smart 72V", unit: "IP67" },
];

export const vehicleFeatures = [
  "3 pasajeros",
  "Eje diferencial integrado",
  "Frenos hidráulicos",
  "Componentes IP67",
];

/** Stats del parque EVOTUC en operación (en alianza con GOU). */
export const cityStats = [
  { value: 25, suffix: "", label: "Unidades en el parque EVOTUC" },
  { value: 100, suffix: "", label: "Viajes diarios en operación" },
];

export const cityPipeline = ["Posadas", "Nordelta"];

export type SocialStat = { value: number; suffix: string; label: string };

/** Datos de producto del modelo SD7500-KKDZK-1 (EVOTUC City 7500). */
export const socialStats: SocialStat[] = [
  { value: 100, suffix: "%", label: "Eléctrico" },
  { value: 0, suffix: " L", label: "De nafta" },
  { value: vehicleRangeKm, suffix: " km", label: "De autonomía" },
  { value: 72, suffix: " km/h", label: "Velocidad máxima" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

// TODO: agregar testimonios reales (sin placeholders). La sección queda oculta
// mientras este array esté vacío.
export const testimonials: Testimonial[] = [];

export type FAQ = { q: string; a: string };

export const faqs: FAQ[] = [
  {
    q: "¿Cómo es el patentamiento?",
    a: "Te acompañamos en la gestión y documentación necesaria según la normativa de tu provincia/municipio. La unidad cuenta con certificaciones de importación y batería (UN38.3).",
  },
  {
    q: "¿Cuál es la autonomía real?",
    a: "El fabricante certifica 221 km de autonomía por carga para el EVOTUC City 7500, con una batería de litio de 76,8 V / 168 Ah (aprox. 12,9 kWh). En uso urbano real (arranques, paradas y carga variable) el rango efectivo puede variar según la operación, pero está dimensionada para cubrir una jornada completa de servicio con una sola carga.",
  },
  {
    q: "¿Cuánto tarda y cómo se carga?",
    a: "Se carga sobre una toma domiciliaria estándar, sin infraestructura especial, pensada para una carga nocturna que cubra toda la jornada siguiente. El tiempo exacto depende del cargador de la unidad; te lo confirmamos al cotizar.",
  },
  {
    q: "¿Qué garantía tiene?",
    a: "El vehículo cuenta con certificación de batería UN38.3 y certificaciones de importación. Incluye 12 meses de garantía comercial, con postventa y repuestos en el país.",
  },
  {
    q: "¿Hay financiación o leasing?",
    a: "Tres caminos: compra directa, leasing (alquiler con opción a compra) y condiciones para flotas. En el leasing trabajás con la unidad mientras pagás la cuota, hasta volverte dueño.",
  },
  {
    q: "¿Cuánto demora la entrega e importación?",
    a: "El plazo de entrega estimado es de 90 días desde la confirmación del pedido. Al cotizar te confirmamos disponibilidad y tiempos según stock y configuración.",
  },
];

export type InvestorStep = { title: string; copy: string };

export type InvestorModel = {
  id: "compra" | "fleet" | "city";
  badge: string;
  title: string;
  claim: string;
  copy: string;
  benefits: string[];
  idealFor: string;
  ctaLabel: string;
  steps: InvestorStep[];
};

/**
 * Sección "Invertí en movilidad eléctrica" (#invertir).
 * Contenido comercial / generación de leads: sin cifras, sin rentabilidades,
 * sin nombres de fabricantes. El detalle se da en una reunión, no acá.
 */
export const investorSection = {
  eyebrow: "INVERTÍ EN MOVILIDAD ELÉCTRICA",
  title: "Sé parte de la red de flotas eléctricas que ya está en las calles",
  subtitle:
    "Tres formas de sumarte a la movilidad eléctrica: comprá tu unidad, invertí en una flota o llevá la red a tu ciudad. Elegí la que mejor se adapta a vos.",
  whyNow: [
    "Movilidad urbana 100% eléctrica, con menores costos operativos.",
    "Alta demanda en ciudades medianas.",
    "Un modelo replicable, ciudad por ciudad.",
  ],
  comparison: {
    rows: [
      { label: "Tu rol", fleet: "Inversor", city: "Operador local" },
      { label: "Involucramiento", fleet: "Bajo", city: "Alto" },
      {
        label: "Qué aportás",
        fleet: "Capital para la flota",
        city: "Capital, gestión y conocimiento local",
      },
      {
        label: "Qué aportamos",
        fleet: "Operación integral",
        city: "Vehículos, app, marca y soporte",
      },
    ],
  },
  closing: {
    title: "¿Querés conocer los detalles?",
    copy: "Agendamos una reunión y te presentamos el modelo que mejor se ajusta a tu perfil.",
    ctaPrimary: "Hablemos",
    ctaWhatsapp: "Escribinos por WhatsApp",
    whatsappMessage:
      "Hola, quiero información sobre las formas de sumarme (Compra directa, Fleet Partner o City Partner).",
  },
  legal:
    "La información de esta sección es de carácter general e informativo. No constituye una oferta pública de valores ni una promesa de rentabilidad. Las condiciones de cada modelo se presentan de forma personalizada y están sujetas a evaluación y a la firma de los acuerdos correspondientes.",
} as const;

export const investorModels: InvestorModel[] = [
  {
    id: "compra",
    badge: "Para compradores",
    title: "Compra directa",
    claim: "Comprás tu unidad y es tuya desde el día uno.",
    copy: "Comprás una o más unidades y las sumás a tu propia operación o a la red de GOU. Vos decidís cómo generar ingresos con tu vehículo, con el respaldo de la marca y la posventa.",
    benefits: [
      "Sos dueño de la unidad desde el primer día",
      "Podés sumarte a la red de GOU o operar por tu cuenta",
      "Posventa y repuestos con soporte local",
    ],
    idealFor:
      "Ideal para quienes quieren ser dueños de su vehículo eléctrico sin depender de un tercero.",
    ctaLabel: "Quiero comprar mi unidad",
    steps: [
      {
        title: "Elegís tu unidad",
        copy: "Te asesoramos según el uso que le vas a dar.",
      },
      {
        title: "Cerrás la compra",
        copy: "Coordinamos entrega, documentación y patentamiento.",
      },
      {
        title: "Empezás a operar",
        copy: "La unidad es tuya: la usás por tu cuenta o la sumás a la red de GOU.",
      },
    ],
  },
  {
    id: "fleet",
    badge: "Para inversores",
    title: "Fleet Partner",
    claim: "Tu flota, nuestra operación.",
    copy: "Invertís en una flota de vehículos eléctricos y GOU se encarga de todo lo demás: conductores, mantenimiento, tecnología y gestión diaria. Vos participás de los resultados de la operación, sin involucrarte en el día a día.",
    benefits: [
      "Activo real y tangible",
      "Operación 100 % a cargo del equipo",
      "Reportes periódicos de desempeño",
    ],
    idealFor:
      "Ideal para quienes buscan diversificar en un activo concreto sin operar el negocio.",
    ctaLabel: "Quiero ser Fleet Partner",
    steps: [
      {
        title: "Conversamos",
        copy: "Entendemos tu perfil y armamos una propuesta a medida.",
      },
      {
        title: "Ponemos la flota en la calle",
        copy: "Incorporamos las unidades a la operación de GOU.",
      },
      {
        title: "Seguís los resultados",
        copy: "Recibís información periódica sobre el desempeño de tu flota.",
      },
    ],
  },
  {
    id: "city",
    badge: "Para emprendedores",
    title: "City Partner",
    claim: "Llevá la red a tu ciudad.",
    copy: "Liderás la movilidad eléctrica en tu ciudad con un modelo probado. Nosotros aportamos los vehículos, la app, la marca y el know-how; vos aportás tu conocimiento local y construís un negocio propio.",
    benefits: [
      "Modelo de negocio validado",
      "Tecnología y marca desde el día uno",
      "Acompañamiento en el lanzamiento y la operación",
    ],
    idealFor:
      "Ideal para emprendedores con arraigo local que quieren desarrollar un negocio en su ciudad.",
    ctaLabel: "Quiero ser City Partner",
    steps: [
      {
        title: "Analizamos tu ciudad",
        copy: "Evaluamos demanda, regulación y potencial.",
      },
      {
        title: "Preparamos el lanzamiento",
        copy: "Flota, conductores, app y activación comercial.",
      },
      {
        title: "Operás con respaldo",
        copy: "Gestionás la red local con nuestro soporte continuo.",
      },
    ],
  },
];
