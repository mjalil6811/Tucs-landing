/**
 * Diccionario en INGLÉS. Tiene que tener las mismas claves que lib/i18n/es.ts
 * (si falta o sobra algo, TypeScript da error).
 */
import type { Dictionary } from "./es";

export const en: Dictionary = {
  meta: {
    title: "{brand} · Sustainable electric mobility for people, parcels and cargo",
    description:
      "We import and sell 100% electric vehicles for passengers, delivery and cargo in Argentina. Zero emissions, lower cost per kilometre and a model designed so the vehicle becomes yours.",
    keywords: [
      "electric tricycle",
      "electric mobility Argentina",
      "electric delivery vehicle",
      "electric light cargo",
      "electric vehicle importer",
    ],
    tagline: "Electric mobility that moves your business without polluting.",
    og: {
      alt: "{brand} · Electric mobility for passengers, delivery and cargo",
      lines: ["Electric mobility to", "carry, deliver and work."],
      footer: "Official importer · 100% electric",
    },
  },

  nav: {
    links: [
      { label: "Use cases", anchor: "casos-de-uso" },
      { label: "Models", anchor: "el-vehiculo" },
      { label: "FAQ", anchor: "faq" },
    ],
    cta: "Get a quote",
    partnerLinks: [
      { label: "Partner models", anchor: "invertir" },
      { label: "Cities", anchor: "para-ciudades" },
      { label: "Contact", anchor: "contacto" },
    ],
    partnerCta: "Join us",
    home: "Home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainLabel: "Main navigation",
    skip: "Skip to content",
    language: { label: "Language", switchTo: "Ver en español" },
  },

  trustChips: ["100% electric", "UN38.3 certified", "Warranty and spare parts in Argentina"],

  hero: {
    eyebrow: "OFFICIAL IMPORTER · 100% ELECTRIC",
    titleStart: "Electric mobility to carry people, deliver and work",
    titleHighlight: "without polluting.",
    subtitle:
      "We import and sell 100% electric vehicles for passengers, delivery and cargo. More output per trip, zero emissions and a model designed so the vehicle becomes yours.",
    ctaPrimary: "Get a quote",
    ctaSecondary: "See use cases",
    imageAlt: "EVOTUC EVO-Pasajeros electric tricycle, front view",
    modelLabel: "MODEL",
    rangeBadge: "KM RANGE",
    photoNote: "Manufacturer catalogue photo · EVOTUC units may differ in details",
  },

  alliance: { label: "In partnership with" },

  useCases: {
    eyebrow: "USE CASES",
    title: "Three models. Many jobs.",
    subtitle:
      "Passengers, deliveries or light cargo: there is an EVOTUC model for every job. You choose what for.",
    swipeHint: "Swipe to see more",
    items: [
      {
        id: "pasajeros",
        title: "Passengers (B2C)",
        copy: "Buy your own unit to carry passengers: 3 seats, up to 160 km per charge and no fuel costs.",
        cta: "I want mine",
        alt: "Electric passenger tricycle",
      },
      {
        id: "delivery",
        title: "Delivery and last mile",
        copy: "Quiet, affordable, emission-free urban delivery. Ideal for shops, pharmacies and delivery apps.",
        cta: "Equip my deliveries",
        alt: "Electric van for delivery and last mile",
      },
      {
        id: "carga",
        title: "Light cargo",
        copy: "Move goods around the city with no fuel and no emissions. Cargo versions available.",
        cta: "See cargo version",
        alt: "Electric light cargo tricycle",
      },
      {
        id: "flotas",
        title: "Fleets and companies (B2B)",
        copy: "Equip your operation with vehicles, spare parts and support for your company.",
        cta: "Quote a fleet",
        alt: "Fleet of EVOTUC electric vehicles",
      },
      {
        id: "ciudades",
        title: "Cities and operators",
        copy: "Vehicles for municipalities and transport operators: electric, quiet, zero-emission urban service.",
        cta: "Get a quote for my city",
        alt: "EVO-Pasajeros electric tricycle for city operations",
      },
      {
        id: "turismo",
        title: "Tourism and tours",
        copy: "Quiet, smoke-free electric city tours. Ideal for municipalities, hotels and tour operators.",
        cta: "Add tourism",
        alt: "Electric tricycle for tourism and tours",
      },
    ],
  },

  investor: {
    eyebrow: "INVEST IN ELECTRIC MOBILITY",
    title: "Join the electric fleet network that is already on the streets",
    subtitle:
      "Three ways to get into electric mobility: buy your own vehicle, invest in a fleet or bring the network to your city. Pick the one that fits you best.",
    models: [
      {
        id: "compra",
        badge: "For buyers",
        title: "Direct purchase",
        claim: "You buy your vehicle and it's yours from day one.",
        copy: "Buy one or more vehicles and add them to your own operation or to the GOU network. You decide how to earn with your vehicle, backed by the brand and after-sales service.",
        benefits: [
          "You own the vehicle from day one",
          "Join the GOU network or operate on your own",
          "After-sales and spare parts with local support",
        ],
        idealFor: "Ideal for those who want to own their electric vehicle without depending on a third party.",
        ctaLabel: "I want to buy a vehicle",
        steps: [
          { title: "Choose your vehicle", copy: "We advise you based on how you'll use it." },
          { title: "Close the purchase", copy: "We handle delivery, paperwork and registration." },
          { title: "Start operating", copy: "The vehicle is yours: run it yourself or add it to the GOU network." },
        ],
      },
      {
        id: "fleet",
        badge: "For investors",
        title: "Fleet Partner",
        claim: "Your fleet, our operation.",
        copy: "You invest in a fleet of electric vehicles and GOU takes care of everything else: drivers, maintenance, technology and day-to-day management. You share in the operation's results without being involved in daily operations.",
        benefits: [
          "A real, tangible asset",
          "Operation fully handled by the team",
          "Regular performance reports",
        ],
        idealFor: "Ideal for those looking to diversify into a concrete asset without running the business.",
        ctaLabel: "I want to be a Fleet Partner",
        steps: [
          { title: "We talk", copy: "We understand your profile and put together a tailored proposal." },
          { title: "We put the fleet on the street", copy: "We add the vehicles to GOU's operation." },
          { title: "You follow the results", copy: "You receive regular updates on your fleet's performance." },
        ],
      },
      {
        id: "city",
        badge: "For entrepreneurs",
        title: "City Partner",
        claim: "Bring the network to your city.",
        copy: "Lead electric mobility in your city with a proven model. We provide the vehicles, the app, the brand and the know-how; you bring your local knowledge and build your own business.",
        benefits: [
          "Validated business model",
          "Technology and brand from day one",
          "Support during launch and operation",
        ],
        idealFor: "Ideal for entrepreneurs with local roots who want to build a business in their city.",
        ctaLabel: "I want to be a City Partner",
        steps: [
          { title: "We analyse your city", copy: "We assess demand, regulation and potential." },
          { title: "We prepare the launch", copy: "Fleet, drivers, app and commercial activation." },
          { title: "You operate with backing", copy: "You run the local network with our ongoing support." },
        ],
      },
    ],
    howItWorks: { title: "How it works", tabsLabel: "How each model works" },
    comparison: {
      title: "Fleet Partner vs. City Partner",
      caption: "Qualitative comparison between Fleet Partner and City Partner",
      category: "Category",
      rows: [
        { label: "Your role", fleet: "Investor", city: "Local operator" },
        { label: "Involvement", fleet: "Low", city: "High" },
        { label: "What you bring", fleet: "Capital for the fleet", city: "Capital, management and local knowledge" },
        { label: "What we bring", fleet: "Full operation", city: "Vehicles, app, brand and support" },
      ],
    },
    whyNow: {
      title: "Why now?",
      items: [
        "100% electric urban mobility, with lower operating costs.",
        "High demand in mid-sized cities.",
        "A replicable model, city by city.",
      ],
    },
    closing: {
      title: "Want to know the details?",
      copy: "We'll set up a meeting and present the model that best fits your profile.",
      ctaPrimary: "Let's talk",
      ctaWhatsapp: "Message us on WhatsApp",
      whatsappMessage:
        "Hi, I'd like information about the ways to join (Direct purchase, Fleet Partner or City Partner).",
    },
    legal:
      "The information in this section is general and for information purposes only. It is not a public offering of securities or a promise of returns. The terms of each model are presented individually and are subject to assessment and to the signing of the corresponding agreements.",
  },

  vehicle: {
    eyebrow: "THE MODELS",
    title: "Three models. One platform built for everyday work.",
    subtitle:
      "Passengers, cargo or delivery: all three share a 7.5 kW motor, a 76.8 V / 168 Ah lithium battery and an integrated differential axle.",
    tabsLabel: "Choose a model",
    modelLabel: "MODEL",
    photoLabel: "View photo",
    photoNote: "Manufacturer photos · the EVOTUC unit may differ in details",
    cta: "Get a quote:",
    download: "Download spec sheet (PDF)",
    specsNote: "Manufacturer data (Langfang Sandi). Range varies with load, speed and use.",
    models: [
      {
        id: "city",
        tab: "EVO-Pasajeros",
        sheet: "/fichas/EVOTUC_EVO-Pasajeros_Spec_sheet.pdf",
        name: "EVO-Pasajeros",
        tagline: "Electric tricycle for 3 passengers. Ideal for urban transport, tourism and city tours.",
        alt: "EVO-Pasajeros electric passenger tricycle, orange",
        features: ["3 passengers", "Integrated differential axle", "Hydraulic brakes", "IP67 motor"],
        specs: [
          { label: "Range", value: "160", unit: "km at 50 km/h" },
          { label: "Top speed", value: "72", unit: "km/h" },
          { label: "Power", value: "7.5", unit: "kW · 72V" },
          { label: "Capacity", value: "3", unit: "passengers" },
          { label: "Lithium battery", value: "76.8V / 168", unit: "Ah" },
          { label: "Max. gradient", value: "≥ 35", unit: "%" },
          { label: "Charging time", value: "6.5", unit: "h" },
          { label: "Brakes", value: "Hydraulic" },
        ],
      },
      {
        id: "caja",
        tab: "EVO-Cargo",
        sheet: "/fichas/EVOTUC_EVO-Cargo_Spec_sheet.pdf",
        name: "EVO-Cargo",
        tagline: "Electric cargo tricycle with a 1.70 × 1.20 m open box and up to 600 kg payload.",
        alt: "EVO-Cargo electric cargo tricycle with open box, blue",
        features: ["1.70 × 1.20 m box", "Integrated differential axle", "Hydraulic brakes", "IP67 motor"],
        specs: [
          { label: "Range", value: "140", unit: "km fully loaded" },
          { label: "Top speed", value: "60", unit: "km/h" },
          { label: "Power", value: "7.5", unit: "kW · 72V" },
          { label: "Payload", value: "600", unit: "kg" },
          { label: "Lithium battery", value: "76.8V / 168", unit: "Ah" },
          { label: "Max. gradient", value: "≥ 35", unit: "%" },
          { label: "Charging time", value: "6.5", unit: "h" },
          { label: "Dimensions", value: "3,175 × 1,470", unit: "× 1,825 mm" },
        ],
      },
      {
        id: "furgon",
        tab: "EVO-Entregas",
        sheet: "/fichas/EVOTUC_EVO-Entregas_Spec_sheet.pdf",
        name: "EVO-Entregas",
        tagline: "Closed electric van for deliveries and last mile, with up to 500 kg payload.",
        alt: "EVO-Entregas electric van with closed box, white",
        features: ["Closed box", "Integrated differential axle", "Hydraulic brakes", "IP67 motor and controller"],
        specs: [
          { label: "Range", value: "140", unit: "km fully loaded" },
          { label: "Top speed", value: "60", unit: "km/h" },
          { label: "Power", value: "7.5", unit: "kW · 72V" },
          { label: "Payload", value: "500", unit: "kg" },
          { label: "Lithium battery", value: "76.8V / 168", unit: "Ah" },
          { label: "Max. gradient", value: "≥ 35", unit: "%" },
          { label: "Charging time", value: "6.5", unit: "h" },
          { label: "Brakes", value: "Hydraulic" },
        ],
      },
    ],
  },

  cities: {
    eyebrow: "FOR CITIES AND OPERATORS",
    title: "The model already works. Bring it to your city.",
    bodyStart: "In partnership with",
    bodyOperating: "we already operate in",
    cities: ["San Francisco (Córdoba)", "Reconquista (Santa Fe)"],
    and: "and",
    bodyEnd:
      ": real operations proving that electric moves businesses and cities. We've spent 3 years developing the right vehicle for everyday work.",
    cta: "I want to operate in my city",
    imageAlt: "EVOTUC electric tricycle carrying passengers in the city",
    pipelineTitle: "Next cities",
    pipeline: ["Posadas", "Formosa", "Ezeiza", "Rafaela"],
    footnote: "Product data for model {model}. Fleet and operation in partnership with {partner}.",
  },

  proof: {
    statLabels: ["Electric", "Fuel", "Range", "Top speed"],
    testimonials: [],
  },

  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    title: "What you need to know.",
    items: [
      {
        q: "How does vehicle registration work?",
        a: "The vehicles are type-approved, with EEC certification, and can be registered in Argentina. We help you with the paperwork your province or municipality requires. The battery is UN38.3 certified.",
      },
      {
        q: "What is the real-world range?",
        a: "According to the manufacturer, the EVO-Pasajeros covers up to 160 km per charge at 50 km/h, and the EVO-Cargo and EVO-Entregas 140 km fully loaded. All three use a 76.8 V / 168 Ah lithium battery (12.9 kWh). In real use (starts, stops and varying loads) range depends on the operation, but it covers a full working day on a single charge.",
      },
      {
        q: "How is it charged and how long does it take?",
        a: "It plugs into single-phase 220 V. A full charge takes about 6.5 hours according to the manufacturer. An overnight charge covers the next working day.",
      },
      {
        q: "What warranty does it have?",
        a: "12-month factory warranty from delivery, covering motor, controller, drivetrain, battery (total failure or capacity below 80 %), body, brakes, suspension, electrical parts, chargers and paint. Wear parts and damage from impacts or lack of maintenance are not covered. Spare parts in Argentina within 7 business days. Service at partner workshops: email info@evotuc.com to find the nearest one.",
      },
      {
        q: "What colours are available?",
        a: "EVO-Pasajeros in orange, EVO-Cargo in blue and EVO-Entregas in white. Other colours on request. Ask on WhatsApp what is in stock.",
      },
      {
        q: "Can it be used in the rain?",
        a: "Yes. The motor is IP67 rated against dust and water. Don't drive when the water is above the wheel axle.",
      },
      {
        q: "What driving licence is needed?",
        a: "Each municipality sets it according to the vehicle category. We help you find out what yours requires.",
      },
      {
        q: "Do you ship outside Córdoba?",
        a: "Yes, we deliver anywhere in Argentina. Freight is paid by the customer.",
      },
      {
        q: "How long do delivery and import take?",
        a: "If units are in stock, delivery is immediate. If they need to be imported, the estimated lead time is 90 days from order confirmation. When we quote, we confirm availability.",
      },
    ],
  },

  contact: {
    eyebrow: "ELECTRIFY YOUR OPERATION",
    title: "Ready to electrify your operation?",
    subtitle: "Leave your details and we'll put together a tailored quote. We reply on WhatsApp.",
    perks: ["No-obligation quote", "Advice based on your use", "Reply on WhatsApp"],
    required: "required",
    fields: {
      name: { label: "Name", placeholder: "Your name" },
      phone: { label: "WhatsApp", placeholder: "+54 9 ...", hint: "Include country and area code." },
      city: { label: "City", placeholder: "Your city" },
      interest: { label: "I'm interested in" },
      message: { label: "Message (optional)", placeholder: "Tell us what you need" },
    },
    interests: {
      vehiculos: "Buying vehicles",
      flota: "Fleet",
      delivery: "Delivery",
      fleet: "Fleet Partner",
      city: "City Partner",
      indefinido: "Not sure yet",
    },
    errors: {
      name: "Enter your name.",
      phone: "Enter your WhatsApp number.",
      phoneInvalid: "Enter a valid number, including the area code.",
      city: "Enter your city.",
      summary: "Please check the highlighted fields.",
    },
    submit: "Send and get a quote",
    sending: "Sending…",
    privacyNote: "By sending you accept our",
    privacyLink: "privacy policy",
    success: {
      title: "Done! We got your enquiry.",
      body: "We'll get back to you shortly on WhatsApp.",
      again: "Send another enquiry",
    },
    error: {
      before: "We couldn't send the form.",
      link: "Message us on WhatsApp",
      after: "and we'll reply directly.",
    },
    whatsappMessage:
      "Hi {brand}, I'm {name} from {city}. I'm interested in: {interest}. {message}My WhatsApp: {phone}.",
    whatsappMessageExtra: "Message: {message}. ",
  },

  partners: {
    meta: {
      title: "Partners: invest or bring the network to your city",
      description:
        "In partnership with GOU: buy your own unit, invest in an electric vehicle fleet (Fleet Partner) or run the network in your city (City Partner).",
    },
    hero: {
      eyebrow: "PARTNERS · IN PARTNERSHIP WITH",
      title: "Join the electric mobility network.",
      subtitle:
        "Together with GOU we offer three ways to take part: buy your own unit, invest in a fleet (Fleet Partner) or run the network in your city (City Partner).",
      ctaPrimary: "See the models",
      ctaSecondary: "I want to join",
      imageAlt: "EVOTUC EVO-Pasajeros electric tricycle",
      back: "See EVOTUC vehicles",
    },
    contact: {
      eyebrow: "JOIN US",
      title: "Want to join as a partner?",
      subtitle:
        "Leave your details and we'll present the model that best fits your profile. We reply on WhatsApp.",
      perks: ["No obligation", "We present the model in a meeting", "Reply on WhatsApp"],
      submit: "Send",
    },
  },

  footer: {
    navTitle: "Navigation",
    contactTitle: "Contact",
    partnersLink: "Investors and cities",
    privacy: "Privacy policy",
    legal:
      "© {year} {legalName} · CUIT {cuit} — {brand} is a trademark pending registration. All rights reserved.",
  },

  whatsapp: {
    floatLabel: "Message us on WhatsApp",
    floatMessage: "Hi {brand}, I'd like more information about the electric tricycles.",
  },

  notFound: {
    title: "We couldn't find this page.",
    body: "The link may be wrong or the page may no longer exist.",
    cta: "Back to home",
  },

  privacy: {
    eyebrow: "LEGAL",
    title: "Privacy policy",
    metaDescription: "How {brand} handles the personal data entered on this website.",
    updatedLabel: "Last updated:",
    updated: "December 22, 2026",
    translationNote:
      "This is a translation for reference. In case of any difference, the Spanish version prevails.",
    whoTitle: "Who we are",
    who: "{brand} is a brand of {legalName}, CUIT (Argentine tax ID) {cuit}, with registered address at {address}. We are responsible for the personal data entered on this website ({domain}).",
    dataTitle: "What data we collect",
    dataForm:
      "When you fill in the contact form: your name, your WhatsApp number, your city, what you're interested in and, if you write one, your message.",
    dataMessages: "When you write to us on WhatsApp or by email: what you send us and your number or email address.",
    dataTracking:
      "When you visit this website: we use {services} to measure visits and the enquiries that come from our ads. These services may store cookies in your browser; you can block them in its settings.",
    trackingNames: { ga4: "Google Analytics", meta: "the Meta pixel (Facebook and Instagram)", and: " and " },
    useTitle: "What we use it for",
    uses: [
      "To answer your enquiry and prepare a quote.",
      "To arrange meetings if you're interested in one of our investment models.",
      "To understand how our customers find us, so we can improve.",
    ],
    noSale: "We don't sell or rent your data, and we don't use it for anything other than what this policy says.",
    shareTitle: "Who we share it with",
    shareIntro: "Only with the services we need for the website and contact to work:",
    services: {
      whatsapp: "WhatsApp (Meta): when you send the form, WhatsApp opens with your message so you can send it to us.",
      formspree: "Formspree: receives the form and forwards it to us (servers in the United States).",
      vercel: "Vercel: website hosting (servers in the United States and other countries).",
      ga4: "Google: visit measurement (Google Analytics).",
      meta: "Meta: ad measurement (Meta pixel).",
    },
    abroad:
      "Some of these servers are outside Argentina. We may also disclose data if a competent authority requires it by law.",
    retentionTitle: "How long we keep it",
    retention:
      "For as long as we're in touch about your enquiry. If you ask us to delete it, we do so within 30 days, except for data we are legally required to keep.",
    rightsTitle: "Your rights",
    rights:
      "You can ask to access, correct, update or delete your data by writing to {email}. Access is free and can be requested every six months, unless you have a legitimate interest in doing so earlier (Argentine Law 25,326, section 14, subsection 3). We reply within the legal deadlines: 10 calendar days for access and 5 business days to correct or delete.",
    authority:
      "The Agency for Access to Public Information, as the supervisory authority of Law No. 25,326, has the power to handle complaints and claims filed by anyone whose rights are affected by non-compliance with the rules on personal data protection.",
    changesTitle: "Changes to this policy",
    changes: "If we change it, we update the date above.",
  },
};
