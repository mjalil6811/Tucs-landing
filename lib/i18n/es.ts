/**
 * Diccionario en ESPAÑOL (idioma por defecto). Es la referencia: lib/i18n/en.ts
 * tiene que tener exactamente las mismas claves (TypeScript lo controla).
 *
 * Marcadores entre llaves ({brand}, {partner}, {model}…) se completan con fill()
 * de lib/i18n/format.ts. No escribir datos de contacto acá: van en lib/brand.ts.
 */
import type { Interest, InvestorModelId, UseCaseId } from "@/lib/content";

export const es = {
  meta: {
    title: "{brand} · Movilidad eléctrica sustentable para personas, paquetes y carga",
    description:
      "Importamos y comercializamos vehículos 100% eléctricos para pasajeros, delivery y carga. Cero emisiones, menor costo por kilómetro y un modelo para que el vehículo sea tuyo. Aliado de GOU.",
    keywords: [
      "triciclo eléctrico",
      "movilidad eléctrica Argentina",
      "vehículo eléctrico delivery",
      "carga liviana eléctrica",
      "importador vehículos eléctricos",
    ],
    tagline: "Movilidad eléctrica que mueve tu negocio sin contaminar.",
    og: {
      alt: "{brand} · Movilidad eléctrica para pasajeros, delivery y carga",
      lines: ["Movilidad eléctrica para", "trasladar, repartir y trabajar."],
      footer: "Importador oficial · Aliado de {partner} · 100% eléctrico",
    },
  },

  nav: {
    links: [
      { label: "Casos de uso", anchor: "casos-de-uso" },
      { label: "Invertí", anchor: "invertir" },
      { label: "El vehículo", anchor: "el-vehiculo" },
      { label: "Para ciudades", anchor: "para-ciudades" },
      { label: "Preguntas", anchor: "faq" },
    ],
    cta: "Cotizar",
    home: "Inicio",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mainLabel: "Navegación principal",
    skip: "Saltar al contenido",
    language: { label: "Idioma", switchTo: "Ver en inglés" },
  },

  trustChips: ["100% eléctrico", "Certificación UN38.3", "Garantía y repuestos en el país"],

  hero: {
    eyebrow: "IMPORTADOR OFICIAL · ALIADO DE",
    titleStart: "Movilidad eléctrica para trasladar, repartir y trabajar",
    titleHighlight: "sin contaminar.",
    subtitle:
      "Importamos y comercializamos vehículos 100% eléctricos para pasajeros, delivery y carga. Más rendimiento por viaje, cero emisiones y un modelo pensado para que el vehículo se pague solo y sea tuyo.",
    ctaPrimary: "Cotizar unidades",
    ctaSecondary: "Ver casos de uso",
    imageAlt: "Triciclo eléctrico EVOTUC City 7500, modelo SANDI SD7500, vista frontal",
    modelLabel: "MODELO",
    rangeBadge: "KM AUTONOMÍA",
    photoNote: "Foto de catálogo del fabricante · la unidad EVOTUC puede variar en detalles",
  },

  alliance: { label: "En alianza con" },

  useCases: {
    eyebrow: "CASOS DE USO",
    title: "Un vehículo. Muchos trabajos.",
    subtitle:
      "El mismo triciclo eléctrico resuelve transporte de pasajeros, reparto y carga liviana. Vos elegís para qué.",
    swipeHint: "Deslizá para ver más",
    items: [
      {
        id: "pasajeros",
        title: "Pasajeros (B2C)",
        copy: "Sumate como conductor y volvete dueño de tu unidad y de tu tiempo, en alianza con GOU.",
        cta: "Quiero ser dueño",
        alt: "Triciclo eléctrico de pasajeros",
      },
      {
        id: "delivery",
        title: "Delivery y última milla",
        copy: "Reparto urbano silencioso, económico y sin emisiones. Ideal para comercios, farmacias y apps de envío.",
        cta: "Equipar mi reparto",
        alt: "Furgón eléctrico para delivery y última milla",
      },
      {
        id: "carga",
        title: "Carga liviana",
        copy: "Mové mercadería por la ciudad sin nafta y sin emisiones. Versiones de carga disponibles.",
        cta: "Ver versión carga",
        alt: "Triciclo eléctrico de carga liviana",
      },
      {
        id: "flotas",
        title: "Flotas y empresas (B2B)",
        copy: "Equipá tu operación con unidades, repuestos y soporte. Financiación para flotas.",
        cta: "Cotizar flota",
        alt: "Flota de vehículos eléctricos EVOTUC",
      },
      {
        id: "ciudades",
        title: "Ciudades y operadores",
        copy: "Abrí una ciudad con un modelo ya probado. Activación en ~90 días.",
        cta: "Operar en mi ciudad",
        alt: "Minicab eléctrico para operación en ciudades",
      },
      {
        id: "turismo",
        title: "Turismo y paseos",
        copy: "City tours y paseos eléctricos, silenciosos y sin humo. Ideal para municipios, hoteles y operadores turísticos.",
        cta: "Sumar turismo",
        alt: "Triciclo eléctrico para turismo y paseos",
      },
    ] as { id: UseCaseId; title: string; copy: string; cta: string; alt: string }[],
  },

  /* Sección de inversores (#invertir): sin cifras, sin rentabilidades, sin
     nombres de fabricantes. El detalle se da en una reunión, no acá. */
  investor: {
    eyebrow: "INVERTÍ EN MOVILIDAD ELÉCTRICA",
    title: "Sé parte de la red de flotas eléctricas que ya está en las calles",
    subtitle:
      "Tres formas de sumarte a la movilidad eléctrica: comprá tu unidad, invertí en una flota o llevá la red a tu ciudad. Elegí la que mejor se adapta a vos.",
    models: [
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
          { title: "Elegís tu unidad", copy: "Te asesoramos según el uso que le vas a dar." },
          { title: "Cerrás la compra", copy: "Coordinamos entrega, documentación y patentamiento." },
          { title: "Empezás a operar", copy: "La unidad es tuya: la usás por tu cuenta o la sumás a la red de GOU." },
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
        idealFor: "Ideal para quienes buscan diversificar en un activo concreto sin operar el negocio.",
        ctaLabel: "Quiero ser Fleet Partner",
        steps: [
          { title: "Conversamos", copy: "Entendemos tu perfil y armamos una propuesta a medida." },
          { title: "Ponemos la flota en la calle", copy: "Incorporamos las unidades a la operación de GOU." },
          { title: "Seguís los resultados", copy: "Recibís información periódica sobre el desempeño de tu flota." },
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
          { title: "Analizamos tu ciudad", copy: "Evaluamos demanda, regulación y potencial." },
          { title: "Preparamos el lanzamiento", copy: "Flota, conductores, app y activación comercial." },
          { title: "Operás con respaldo", copy: "Gestionás la red local con nuestro soporte continuo." },
        ],
      },
    ] as {
      id: InvestorModelId;
      badge: string;
      title: string;
      claim: string;
      copy: string;
      benefits: string[];
      idealFor: string;
      ctaLabel: string;
      steps: { title: string; copy: string }[];
    }[],
    howItWorks: { title: "Cómo funciona", tabsLabel: "Cómo funciona cada modelo" },
    comparison: {
      title: "Fleet Partner vs. City Partner",
      caption: "Comparativa cualitativa entre Fleet Partner y City Partner",
      category: "Categoría",
      rows: [
        { label: "Tu rol", fleet: "Inversor", city: "Operador local" },
        { label: "Involucramiento", fleet: "Bajo", city: "Alto" },
        { label: "Qué aportás", fleet: "Capital para la flota", city: "Capital, gestión y conocimiento local" },
        { label: "Qué aportamos", fleet: "Operación integral", city: "Vehículos, app, marca y soporte" },
      ],
    },
    whyNow: {
      title: "¿Por qué ahora?",
      items: [
        "Movilidad urbana 100% eléctrica, con menores costos operativos.",
        "Alta demanda en ciudades medianas.",
        "Un modelo replicable, ciudad por ciudad.",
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
  },

  vehicle: {
    eyebrow: "EL VEHÍCULO",
    title: "Diseñado para trabajar todos los días.",
    modelLabel: "MODELO",
    imageAlt: "Triciclo eléctrico EVOTUC City 7500, modelo SANDI SD7500, vista trasera 3/4",
    photoNote: "Foto de catálogo del fabricante · la unidad EVOTUC puede variar en detalles",
    features: ["3 pasajeros", "Eje diferencial integrado", "Frenos hidráulicos", "Componentes IP67"],
    specs: [
      { label: "Autonomía", value: "221", unit: "km" },
      { label: "Velocidad máx.", value: "72", unit: "km/h" },
      { label: "Potencia", value: "7,5", unit: "kW · 72V" },
      { label: "Capacidad", value: "3", unit: "pasajeros" },
      { label: "Batería litio", value: "76,8V / 168", unit: "Ah" },
      { label: "Pendiente máx.", value: "≥ 35", unit: "%" },
      { label: "Frenos", value: "Hidráulicos", unit: "20 m" },
      { label: "Controlador", value: "Smart 72V", unit: "IP67" },
    ],
    download: "Descargar ficha técnica (PDF)",
    downloadNote: "Ficha técnica oficial del fabricante SANDI (en español).",
  },

  cities: {
    eyebrow: "PARA CIUDADES Y OPERADORES",
    title: "El modelo ya funciona. Llevalo a tu ciudad.",
    bodyStart: "En alianza con",
    bodyOperating: "ya estamos operando en",
    cities: ["San Francisco (Córdoba)", "Corrientes"],
    and: "y",
    bodyEnd:
      ": operaciones reales que demuestran que lo eléctrico mueve negocios y ciudades. Hace 3 años que venimos desarrollando la unidad justa para el trabajo de todos los días.",
    cta: "Quiero operar en mi ciudad",
    imageAlt: "Triciclo eléctrico EVOTUC en operación urbana con pasajeros",
    statLabels: ["Unidades en el parque EVOTUC", "Viajes diarios en operación"],
    pipelineTitle: "Próximas ciudades",
    pipeline: ["Posadas", "Nordelta"],
    footnote: "Datos de producto del modelo {model}. Parque y operación en alianza con {partner}.",
  },

  proof: {
    statLabels: ["Eléctrico", "De nafta", "De autonomía", "Velocidad máxima"],
    /* Testimonios reales (sin placeholders). La sección queda oculta mientras esté vacío. */
    testimonials: [] as { quote: string; name: string; role: string }[],
  },

  faq: {
    eyebrow: "PREGUNTAS FRECUENTES",
    title: "Lo que necesitás saber.",
    items: [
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
    ],
  },

  contact: {
    eyebrow: "ELECTRIFICÁ TU OPERACIÓN",
    title: "¿Listo para electrificar tu operación?",
    subtitle: "Dejanos tus datos y te armamos una cotización a medida. Te respondemos por WhatsApp.",
    perks: ["Cotización sin compromiso", "Asesoramiento según tu uso", "Respuesta por WhatsApp"],
    required: "obligatorio",
    fields: {
      name: { label: "Nombre", placeholder: "Tu nombre" },
      phone: { label: "WhatsApp", placeholder: "+54 9 ...", hint: "Con código de área." },
      city: { label: "Ciudad", placeholder: "Tu ciudad" },
      interest: { label: "Me interesa" },
      message: { label: "Mensaje (opcional)", placeholder: "Contanos qué necesitás" },
    },
    interests: {
      vehiculos: "Comprar vehículos",
      leasing: "Leasing",
      flota: "Flota",
      delivery: "Delivery",
      operar_ciudad: "Operar una ciudad",
      fleet: "Fleet Partner",
      city: "City Partner",
      indefinido: "Todavía no lo sé",
    } as Record<Interest, string>,
    errors: {
      name: "Ingresá tu nombre.",
      phone: "Ingresá tu WhatsApp.",
      phoneInvalid: "Ingresá un número válido, con código de área.",
      city: "Ingresá tu ciudad.",
      summary: "Revisá los campos marcados.",
    },
    submit: "Enviar y cotizar",
    sending: "Enviando…",
    privacyNote: "Al enviar aceptás nuestra",
    privacyLink: "política de privacidad",
    success: {
      title: "¡Listo! Recibimos tu consulta.",
      body: "Te contactamos a la brevedad por WhatsApp.",
      again: "Enviar otra consulta",
    },
    error: {
      before: "No pudimos enviar el formulario.",
      link: "Escribinos por WhatsApp",
      after: "y te respondemos directo.",
    },
    whatsappMessage:
      "Hola {brand}, soy {name} de {city}. Me interesa: {interest}. {message}Mi WhatsApp: {phone}.",
    whatsappMessageExtra: "Mensaje: {message}. ",
  },

  footer: {
    navTitle: "Navegación",
    contactTitle: "Contacto",
    partnerPrefix: "Aliado de",
    privacy: "Política de privacidad",
    legal:
      "© {year} {legalName} · CUIT {cuit} — {brand} es marca en trámite de registro. Todos los derechos reservados.",
  },

  whatsapp: {
    floatLabel: "Escribinos por WhatsApp",
    floatMessage: "Hola {brand}, quiero más info sobre los triciclos eléctricos.",
  },

  notFound: {
    title: "No encontramos esta página.",
    body: "Puede que el link esté mal o que la página ya no exista.",
    cta: "Volver al inicio",
  },

  /* Política de privacidad (Ley 25.326). Hacerla revisar por un asesor legal. */
  privacy: {
    eyebrow: "LEGAL",
    title: "Política de privacidad",
    metaDescription: "Cómo {brand} trata los datos personales que se cargan en este sitio.",
    updatedLabel: "Última actualización:",
    updated: "22 de diciembre de 2026",
    translationNote: "",
    whoTitle: "Quiénes somos",
    who: "{brand} es una marca de {legalName}, CUIT {cuit}, con domicilio en {address}. Somos responsables de los datos personales que se cargan en este sitio ({domain}).",
    dataTitle: "Qué datos juntamos",
    dataForm:
      "Cuando completás el formulario de contacto: tu nombre, tu número de WhatsApp, tu ciudad, qué te interesa y, si lo escribís, tu mensaje.",
    dataMessages: "Cuando nos escribís por WhatsApp o por email: lo que nos mandes y tu número o dirección de email.",
    dataTracking:
      "Cuando visitás este sitio: usamos {services} para medir las visitas y las consultas que llegan desde nuestros anuncios. Estos servicios pueden guardar cookies en tu navegador; podés bloquearlas desde su configuración.",
    trackingNames: { ga4: "Google Analytics", meta: "el píxel de Meta (Facebook e Instagram)", and: " y " },
    useTitle: "Para qué los usamos",
    uses: [
      "Responder tu consulta y armarte una cotización.",
      "Coordinar reuniones si te interesa alguno de nuestros modelos de inversión.",
      "Saber cómo llegan nuestros clientes, para mejorar lo que hacemos.",
    ],
    noSale: "No vendemos ni alquilamos tus datos, y no los usamos para nada distinto de lo que dice esta política.",
    shareTitle: "Con quién los compartimos",
    shareIntro: "Solo con los servicios que necesitamos para que el sitio y el contacto funcionen:",
    services: {
      whatsapp: "WhatsApp (Meta): al enviar el formulario se abre WhatsApp con tu mensaje para que nos lo mandes.",
      formspree: "Formspree: recibe el formulario y nos lo reenvía (servidores en Estados Unidos).",
      vercel: "Vercel: publicación del sitio (servidores en Estados Unidos y otros países).",
      ga4: "Google: medición de visitas (Google Analytics).",
      meta: "Meta: medición de anuncios (píxel de Meta).",
    },
    abroad:
      "Algunos de estos servidores están fuera de la Argentina. También podemos entregar datos si una autoridad competente nos lo exige por ley.",
    retentionTitle: "Cuánto tiempo los guardamos",
    retention:
      "Mientras sigamos en contacto por tu consulta. Si nos pedís que los borremos, lo hacemos dentro de los 30 días, salvo los que una ley nos obligue a conservar.",
    rightsTitle: "Tus derechos",
    rights:
      "Podés pedir ver, corregir, actualizar o borrar tus datos escribiendo a {email}. El acceso es gratis y se puede pedir cada seis meses, salvo que tengas un interés legítimo para hacerlo antes (Ley 25.326, artículo 14, inciso 3). Te respondemos dentro de los plazos de la ley: 10 días corridos para el acceso y 5 días hábiles para corregir o borrar.",
    authority:
      "La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley N.º 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
    changesTitle: "Cambios en esta política",
    changes: "Si la cambiamos, actualizamos la fecha de arriba.",
  },
};

export type Dictionary = typeof es;
