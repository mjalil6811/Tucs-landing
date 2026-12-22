/**
 * Diccionario en ESPAÑOL (idioma por defecto). Es la referencia: lib/i18n/en.ts
 * tiene que tener exactamente las mismas claves (TypeScript lo controla).
 *
 * Marcadores entre llaves ({brand}, {partner}, {model}…) se completan con fill()
 * de lib/i18n/format.ts. No escribir datos de contacto acá: van en lib/brand.ts.
 */
import type { Interest, InvestorModelId, UseCaseId, VehicleModelId } from "@/lib/content";

export const es = {
  meta: {
    title: "{brand} · Movilidad eléctrica sustentable para personas, paquetes y carga",
    description:
      "Importamos y comercializamos vehículos 100% eléctricos para pasajeros, delivery y carga. Cero emisiones, menor costo por kilómetro y un modelo para que el vehículo sea tuyo.",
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
      footer: "Importador oficial · 100% eléctrico",
    },
  },

  nav: {
    links: [
      { label: "Casos de uso", anchor: "casos-de-uso" },
      { label: "Modelos", anchor: "el-vehiculo" },
      { label: "Preguntas", anchor: "faq" },
    ],
    cta: "Cotizar",
    /** Menú de la landing de socios (/socios): anclas de esa página. */
    partnerLinks: [
      { label: "Modelos de socio", anchor: "invertir" },
      { label: "Ciudades", anchor: "para-ciudades" },
      { label: "Contacto", anchor: "contacto" },
    ],
    partnerCta: "Sumate",
    home: "Inicio",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mainLabel: "Navegación principal",
    skip: "Saltar al contenido",
    language: { label: "Idioma", switchTo: "Ver en inglés" },
  },

  trustChips: ["100% eléctrico", "Certificación UN38.3", "Garantía y repuestos en el país"],

  hero: {
    eyebrow: "IMPORTADOR OFICIAL · 100% ELÉCTRICO",
    titleStart: "Movilidad eléctrica para trasladar, repartir y trabajar",
    titleHighlight: "sin contaminar.",
    subtitle:
      "Importamos y comercializamos vehículos 100% eléctricos para pasajeros, delivery y carga. Más rendimiento por viaje, cero emisiones y un modelo pensado para que el vehículo sea tuyo.",
    ctaPrimary: "Cotizar unidades",
    ctaSecondary: "Ver casos de uso",
    imageAlt: "Triciclo eléctrico EVO-Pasajeros de EVOTUC, vista frontal",
    modelLabel: "MODELO",
    rangeBadge: "KM AUTONOMÍA",
    photoNote: "Foto de catálogo del fabricante · la unidad EVOTUC puede variar en detalles",
  },

  alliance: { label: "En alianza con" },

  useCases: {
    eyebrow: "CASOS DE USO",
    title: "Tres modelos. Muchos trabajos.",
    subtitle:
      "Pasajeros, reparto o carga liviana: hay un modelo EVOTUC para cada trabajo. Vos elegís para qué.",
    swipeHint: "Deslizá para ver más",
    items: [
      {
        id: "pasajeros",
        title: "Pasajeros (B2C)",
        copy: "Comprá tu unidad para llevar pasajeros: 3 asientos, hasta 160 km por carga y sin gastar en nafta.",
        cta: "Quiero mi unidad",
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
        copy: "Equipá tu operación con unidades, repuestos y soporte para tu empresa.",
        cta: "Cotizar flota",
        alt: "Flota de vehículos eléctricos EVOTUC",
      },
      {
        id: "ciudades",
        title: "Ciudades y operadores",
        copy: "Unidades para municipios y operadores de transporte: servicio urbano eléctrico, silencioso y sin emisiones.",
        cta: "Cotizar para mi ciudad",
        alt: "Triciclo eléctrico EVO-Pasajeros para operación en ciudades",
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
    eyebrow: "LOS MODELOS",
    title: "Tres modelos. Una misma base para trabajar todos los días.",
    subtitle:
      "Pasajeros, carga o reparto: los tres comparten motor de 7,5 kW, batería de litio de 76,8 V / 168 Ah y eje diferencial integrado.",
    tabsLabel: "Elegí un modelo",
    modelLabel: "MODELO",
    photoLabel: "Ver foto",
    photoNote: "Fotos del fabricante · la unidad EVOTUC puede variar en detalles",
    cta: "Cotizar",
    download: "Descargar ficha (PDF)",
    specsNote: "Datos del fabricante (Langfang Sandi). La autonomía varía según la carga, la velocidad y el uso.",
    models: [
      {
        id: "city",
        tab: "EVO-Pasajeros",
        sheet: "/fichas/EVOTUC_EVO-Pasajeros_Ficha_tecnica.pdf",
        name: "EVO-Pasajeros",
        tagline: "Triciclo eléctrico para 3 pasajeros. Ideal para transporte urbano, turismo y paseos.",
        alt: "Triciclo eléctrico de pasajeros EVO-Pasajeros, color naranja",
        features: ["3 pasajeros", "Eje diferencial integrado", "Frenos hidráulicos", "Motor IP67"],
        specs: [
          { label: "Autonomía", value: "160", unit: "km a 50 km/h" },
          { label: "Velocidad máx.", value: "72", unit: "km/h" },
          { label: "Potencia", value: "7,5", unit: "kW · 72V" },
          { label: "Capacidad", value: "3", unit: "pasajeros" },
          { label: "Batería litio", value: "76,8V / 168", unit: "Ah" },
          { label: "Pendiente máx.", value: "≥ 35", unit: "%" },
          { label: "Tiempo de carga", value: "6,5", unit: "h" },
          { label: "Frenos", value: "Hidráulicos" },
        ],
      },
      {
        id: "caja",
        tab: "EVO-Cargo",
        sheet: "/fichas/EVOTUC_EVO-Cargo_Ficha_tecnica.pdf",
        name: "EVO-Cargo",
        tagline: "Triciclo eléctrico de carga con caja abierta de 1,70 × 1,20 m y hasta 600 kg de carga útil.",
        alt: "Triciclo eléctrico de carga EVO-Cargo con caja abierta, color azul",
        features: ["Caja 1,70 × 1,20 m", "Eje diferencial integrado", "Frenos hidráulicos", "Motor IP67"],
        specs: [
          { label: "Autonomía", value: "140", unit: "km con carga completa" },
          { label: "Velocidad máx.", value: "60", unit: "km/h" },
          { label: "Potencia", value: "7,5", unit: "kW · 72V" },
          { label: "Carga útil", value: "600", unit: "kg" },
          { label: "Batería litio", value: "76,8V / 168", unit: "Ah" },
          { label: "Pendiente máx.", value: "≥ 35", unit: "%" },
          { label: "Tiempo de carga", value: "6,5", unit: "h" },
          { label: "Medidas", value: "3.175 × 1.470", unit: "× 1.825 mm" },
        ],
      },
      {
        id: "furgon",
        tab: "EVO-Entregas",
        sheet: "/fichas/EVOTUC_EVO-Entregas_Ficha_tecnica.pdf",
        name: "EVO-Entregas",
        tagline: "Furgón eléctrico cerrado para reparto y última milla, con hasta 500 kg de carga útil.",
        alt: "Furgón eléctrico EVO-Entregas con caja cerrada, color blanco",
        features: ["Caja cerrada", "Eje diferencial integrado", "Frenos hidráulicos", "Motor y controlador IP67"],
        specs: [
          { label: "Autonomía", value: "140", unit: "km con carga completa" },
          { label: "Velocidad máx.", value: "60", unit: "km/h" },
          { label: "Potencia", value: "7,5", unit: "kW · 72V" },
          { label: "Carga útil", value: "500", unit: "kg" },
          { label: "Batería litio", value: "76,8V / 168", unit: "Ah" },
          { label: "Pendiente máx.", value: "≥ 35", unit: "%" },
          { label: "Tiempo de carga", value: "6,5", unit: "h" },
          { label: "Frenos", value: "Hidráulicos" },
        ],
      },
    ] as {
      id: VehicleModelId;
      tab: string;
      /** PDF en public/fichas, generado con estos mismos datos. */
      sheet: string;
      name: string;
      tagline: string;
      alt: string;
      features: string[];
      specs: { label: string; value: string; unit?: string }[];
    }[],
  },

  cities: {
    eyebrow: "PARA CIUDADES Y OPERADORES",
    title: "El modelo ya funciona. Llevalo a tu ciudad.",
    bodyStart: "En alianza con",
    bodyOperating: "ya estamos operando en",
    cities: ["San Francisco (Córdoba)", "Reconquista (Santa Fe)"],
    and: "y",
    bodyEnd:
      ": operaciones reales que demuestran que lo eléctrico mueve negocios y ciudades. Hace 3 años que venimos desarrollando la unidad justa para el trabajo de todos los días.",
    cta: "Quiero operar en mi ciudad",
    imageAlt: "Triciclo eléctrico EVOTUC en operación urbana con pasajeros",
    pipelineTitle: "Próximas ciudades",
    pipeline: ["Posadas", "Formosa", "Ezeiza", "Rafaela"],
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
        a: "Las unidades están homologadas, con certificado EEC, y son aptas para patentar en Argentina. Te acompañamos con la documentación que pida tu provincia o municipio. La batería tiene certificación UN38.3.",
      },
      {
        q: "¿Cuál es la autonomía real?",
        a: "Según el fabricante, el EVO-Pasajeros hace hasta 160 km por carga a 50 km/h, y el EVO-Cargo y el EVO-Entregas, 140 km con carga completa. Los tres usan una batería de litio de 76,8 V / 168 Ah (12,9 kWh). En uso real (arranques, paradas y carga variable) el rango depende de la operación, pero alcanza para una jornada completa de trabajo con una sola carga.",
      },
      {
        q: "¿Cuánto tarda y cómo se carga?",
        a: "Se conecta a 220 V monofásico. La carga completa tarda unas 6,5 horas según el fabricante. Una carga de noche cubre la jornada siguiente.",
      },
      {
        q: "¿Qué garantía tiene?",
        a: "12 meses de garantía de fábrica desde la entrega, en motor, controlador, transmisión, batería (falla total o capacidad por debajo del 80 %), carrocería, frenos, suspensión, parte eléctrica, cargadores y pintura. No cubre piezas de desgaste ni daños por golpes o falta de mantenimiento. Repuestos en el país, en hasta 7 días hábiles. Service en talleres asociados: para saber cuál te queda más cerca, escribinos a info@evotuc.com.",
      },
      {
        q: "¿Qué colores hay?",
        a: "EVO-Pasajeros en naranja, EVO-Cargo en azul y EVO-Entregas en blanco. Otros colores, a pedido. Consultá qué hay en stock por WhatsApp.",
      },
      {
        q: "¿Se puede usar con lluvia?",
        a: "Sí. El motor tiene protección IP67 contra polvo y agua. No circules cuando el agua supere el eje de las ruedas.",
      },
      {
        q: "¿Qué licencia hace falta para manejarlo?",
        a: "La define cada municipio según la categoría del vehículo. Te ayudamos a averiguar qué pide el tuyo.",
      },
      {
        q: "¿Envían al interior?",
        a: "Sí, entregamos en cualquier destino del país. El flete está a cargo del cliente.",
      },
      {
        q: "¿Cuánto demora la entrega e importación?",
        a: "Si hay unidades en stock, la entrega es inmediata. Si hay que importarlas, el plazo estimado es de 90 días desde la confirmación del pedido. Al cotizar te confirmamos disponibilidad.",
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
      flota: "Flota",
      delivery: "Delivery",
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

  /* Landing de socios (/socios): GOU, Fleet Partner y City Partner. Reusa
     las secciones investor y cities; acá van solo sus textos propios. */
  partners: {
    meta: {
      title: "Socios: invertí o llevá la red a tu ciudad",
      description:
        "En alianza con GOU: comprá tu unidad, invertí en una flota de vehículos eléctricos (Fleet Partner) u operá la red en tu ciudad (City Partner).",
    },
    hero: {
      eyebrow: "SOCIOS · EN ALIANZA CON",
      title: "Sumate a la red de movilidad eléctrica.",
      subtitle:
        "Junto a GOU ofrecemos tres formas de participar: comprar tu unidad, invertir en una flota (Fleet Partner) u operar la red en tu ciudad (City Partner).",
      ctaPrimary: "Ver los modelos",
      ctaSecondary: "Quiero sumarme",
      imageAlt: "Triciclo eléctrico EVO-Pasajeros de EVOTUC",
      back: "Ver los vehículos EVOTUC",
    },
    contact: {
      eyebrow: "SUMATE",
      title: "¿Querés sumarte como socio?",
      subtitle:
        "Dejanos tus datos y te presentamos el modelo que mejor se ajusta a tu perfil. Te respondemos por WhatsApp.",
      perks: ["Sin compromiso", "Te presentamos el modelo en una reunión", "Respuesta por WhatsApp"],
      submit: "Enviar",
    },
  },

  footer: {
    navTitle: "Navegación",
    contactTitle: "Contacto",
    partnersLink: "Inversores y ciudades",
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
