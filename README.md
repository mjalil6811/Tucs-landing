# EVOTUC · Landing

Landing de alta conversión para **EVOTUC** (marca comercial de **GALPEDAL 2000 S.A.S.**, CUIT 30-71905600-4),
importadora y comercializadora de movilidad eléctrica en Argentina, aliada de
**GOU**. El objetivo del sitio es **generar consultas calificadas** (formulario →
WhatsApp) de compradores, flotas e inversores.

> *Movilidad eléctrica que mueve tu negocio sin contaminar.*

## Stack

**Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion.** Todas
las páginas se generan estáticas en el build. Se publica en **Vercel**: un push
a `main` es producción.

```
app/
  layout.tsx            → <html>, fuentes, metadata SEO, Navbar + Footer + WhatsApp (todas las páginas)
  page.tsx              → Home: orden de las secciones
  privacidad/page.tsx   → Política de privacidad (/privacidad)
  opengraph-image.tsx   → Imagen para compartir en redes (PNG generado en el build)
  apple-icon.tsx        → Ícono de iPhone (PNG generado en el build)
  robots.ts, sitemap.ts → Indexación
  globals.css           → Tokens de color + clases base (botones, card, eyebrow)
components/
  layout/               → Navbar, Footer, Logo, WhatsAppButton, Analytics
  sections/             → Una sección de la home = un componente
  ui/                   → Piezas reutilizables: Reveal, Counter, Icons, PulseLine, SectionDivider
lib/
  brand.ts              → FUENTE ÚNICA de marca: nombre, contacto, redes, IDs de tracking, colores
  content.ts            → FUENTE ÚNICA de contenido: textos, listas, specs, FAQ, opciones del formulario
  contact.ts            → CTA que llevan al formulario con un interés preseleccionado
  analytics.ts          → trackEvent() → GA4 + Meta Pixel
public/
  favicon.svg, ficha-tecnica.pdf
  images/               → Fotos (evotuc-*.jpg) · images/catalogo/ → PNG con fondo transparente
```

## Cómo se agrega algo (para escalar sin romper)

| Quiero… | Dónde |
|---|---|
| Cambiar un texto, un spec o una pregunta frecuente | `lib/content.ts` |
| Cambiar teléfono, email, redes o activar tracking | `lib/brand.ts` |
| Agregar una sección a la home | Datos en `lib/content.ts` → componente en `components/sections/` → ubicarla en `app/page.tsx` |
| Agregar un ítem al menú | `navLinks` en `lib/content.ts` (se propaga a header, menú mobile y footer). Usar `"/#ancla"` |
| Agregar una página nueva | `app/<ruta>/page.tsx` (hereda Navbar/Footer) + sumarla en `app/sitemap.ts` |
| Un botón que lleve al formulario con algo elegido | `contactHref(valor)` + `goToContact(e, valor)` de `lib/contact.ts` |
| Medir un click | `trackEvent("nombre_evento", { ... })` de `lib/analytics.ts` |

Reglas:

- **No hardcodear** datos de marca ni de contacto en componentes: siempre desde `lib/brand.ts`.
- **No mostrar precios.** Todos los CTA de producto son "Cotizar" → `#contacto`.
- Colores: si cambian, editar `lib/brand.ts` **y** `app/globals.css` (`:root`).

## Decisiones tomadas

| Variable | Decisión |
|---|---|
| Público | Compradores (B2C y B2B), flotas, operadores de ciudad e inversores |
| CTA principal | Formulario de contacto que abre **WhatsApp** con el mensaje armado (o Formspree, si se configura) |
| Alcance | Landing de una sola página + política de privacidad |
| Inversores (`#invertir`) | Sin cifras, sin rentabilidades ni nombres de fabricantes. El detalle se da en una reunión |
| Fotos del vehículo | Catálogo del fabricante, marcadas como ilustrativas hasta tener fotos propias |

## Datos de contacto (fuente de verdad: `lib/brand.ts`)

| Dato | Valor |
|---|---|
| Razón social | GALPEDAL 2000 S.A.S. · CUIT `30-71905600-4` (`legalName`, `cuit`) |
| WhatsApp | `+54 9 351 390 2753` (`whatsapp: "5493513902753"`) |
| Email | `info@evotuc.com` |
| Dominio | `https://evotuc.com.ar` |
| Dirección | Pulv. Soldado Ramón Cabrera, Córdoba Capital |
| Redes | Todavía no existen: vacías en `social` (se ocultan solas) |

## Tracking y formulario

**GA4 y Meta Pixel** se activan con variables de entorno, sin tocar código
(ver `.env.example`):

| Variable | Dónde se saca |
|---|---|
| `NEXT_PUBLIC_GA4_ID` | Google Analytics → Admin → Flujos de datos → ID de medición (`G-…`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta → Administrador de eventos → ID del conjunto de datos |

En producción se cargan en **Vercel → Settings → Environment Variables**
(Production) y se hace un redeploy. En local, en `.env.local`.

Eventos que ya se envían (`lib/analytics.ts`): `Lead` al enviar el formulario,
`Contact` al tocar el WhatsApp flotante, y eventos custom por cada CTA
(`cta_cotizar`, `cta_caso_de_uso`, `cta_fleet_partner_click`, `descarga_ficha`, …).

El formulario usa WhatsApp; para recibirlo por email, pegar un endpoint de
Formspree en `lib/brand.ts` → `integrations.formspreeEndpoint`.
La política de privacidad lista solos los servicios activos.

## Pendientes / a confirmar antes de escalar

1. **Dominio vs. email** → el sitio usa `evotuc.com.ar` pero el email es `@evotuc.com`. Confirmar cuál es el correcto.
2. **Redes sociales** → crear las cuentas y pegar las URL en `lib/brand.ts` → `social`.
3. **Dirección** → verificar abreviatura, altura y CP (`TODO` en `lib/brand.ts`); que coincida con la sede social de GALPEDAL.
4. **Tracking** → cargar `NEXT_PUBLIC_GA4_ID` y `NEXT_PUBLIC_META_PIXEL_ID` en Vercel.
5. **Testimonios** → la sección queda oculta hasta cargar testimonios reales en `lib/content.ts`.
6. **Política de privacidad** → texto base; hacerla revisar por un asesor legal.

## Desarrollo local

```bash
npm install
npm run dev         # http://localhost:3000
npm run typecheck   # tipos
npm run lint        # lint
npm run build       # build de producción
```

## Deploy

`.github/workflows/deploy-vercel.yml` despliega a producción en cada push a
`main` (secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`). Los
headers de seguridad están en `next.config.mjs`.
