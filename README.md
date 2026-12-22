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

**Idiomas:** español en la raíz (`/`, `/privacidad`) e inglés bajo `/en`
(`/en`, `/en/privacidad`). El selector del menú cambia de idioma manteniendo la
página y la sección.

```
middleware.ts           → Sirve el español en la raíz (internamente /es) y redirige /es/… → /…
app/
  [lang]/layout.tsx     → <html lang>, fuentes, SEO + hreflang, Navbar + Footer + WhatsApp
  [lang]/page.tsx       → Home: orden de las secciones
  [lang]/privacidad/    → Política de privacidad
  [lang]/opengraph-image.tsx → Imagen para redes, una por idioma (PNG generado en el build)
  [lang]/not-found.tsx  → 404 con el diseño del sitio
  apple-icon.tsx, robots.ts, sitemap.ts, globals.css
components/
  layout/               → Navbar (con selector de idioma), Footer, Logo, WhatsAppButton, Analytics
  sections/             → Una sección de la home = un componente; recibe sus textos por la prop `t`
  ui/                   → SectionHeader, Reveal, Counter, Icons, PulseLine, SectionDivider
lib/
  i18n/es.ts, en.ts     → TODOS los textos del sitio, uno por idioma (mismas claves)
  i18n/config.ts        → Idiomas y helpers de rutas (localePath, homeAnchor)
  brand.ts              → Marca, contacto, razón social, redes, IDs de tracking, colores
  content.ts            → Datos que no dependen del idioma: modelo, números, imágenes, códigos
  contact.ts            → CTA que llevan al formulario con un interés preseleccionado
  analytics.ts          → trackEvent() → GA4 + Meta Pixel
public/
  favicon.svg, ficha-tecnica.pdf
  images/               → Fotos (evotuc-*.jpg) · images/catalogo/ → PNG con fondo transparente
```

## Cómo se agrega algo (para escalar sin romper)

| Quiero… | Dónde |
|---|---|
| Cambiar un texto o una pregunta frecuente | `lib/i18n/es.ts` **y** `lib/i18n/en.ts` |
| Cambiar teléfono, email, redes o razón social | `lib/brand.ts` |
| Cambiar un número, foto o código (no texto) | `lib/content.ts` |
| Agregar una sección a la home | Textos en `lib/i18n/es.ts` + `en.ts` → componente en `components/sections/` (usar `SectionHeader`) → ubicarla en `app/[lang]/page.tsx` |
| Agregar un ítem al menú | `nav.links` en los dos diccionarios (header, menú mobile y footer) |
| Agregar una página nueva | `app/[lang]/<ruta>/page.tsx` (hereda Navbar/Footer) + sumarla en `app/sitemap.ts` |
| Sumar un idioma | `lib/i18n/config.ts` (`locales`) + diccionario nuevo + registrarlo en `lib/i18n/index.ts` + regla en `middleware.ts` |
| Un botón que lleve al formulario con algo elegido | `contactHref(valor)` + `goToContact(e, valor)` de `lib/contact.ts` |
| Medir un click | `trackEvent("nombre_evento", { ... })` de `lib/analytics.ts` |

Reglas:

- **No escribir texto en los componentes**: todo va en los diccionarios. Si falta una clave en `en.ts`, TypeScript da error.
- **No hardcodear** datos de marca ni de contacto: siempre desde `lib/brand.ts`.
- **No mostrar precios.** Todos los CTA de producto son "Cotizar" → `#contacto`.
- Colores: si cambian, editar `lib/brand.ts` **y** `app/globals.css` (`:root`).

## Decisiones tomadas

| Variable | Decisión |
|---|---|
| Público | Compradores (B2C y B2B), flotas, operadores de ciudad e inversores |
| CTA principal | Formulario de contacto que abre **WhatsApp** con el mensaje armado (o Formspree, si se configura) |
| Alcance | Landing de una sola página + política de privacidad, en español e inglés |
| Inversores (`#invertir`) | Sin cifras, sin rentabilidades ni nombres de fabricantes. El detalle se da en una reunión |
| Fotos del vehículo | Catálogo del fabricante, marcadas como ilustrativas hasta tener fotos propias |

## Datos de contacto (fuente de verdad: `lib/brand.ts`)

| Dato | Valor |
|---|---|
| Razón social | GALPEDAL 2000 S.A.S. · CUIT `30-71905600-4` (`legalName`, `cuit`) |
| WhatsApp | `+54 9 351 390 2753` (`whatsapp: "5493513902753"`) |
| Email | `info@evotuc.com` |
| Dominio | `https://www.evotuc.com` (evotuc.com redirige a www) |
| Dirección | Pulv. Soldado Ramón Cabrera, Córdoba Capital |
| Redes | Todavía no existen: vacías en `social` (se ocultan solas) |

## Tracking y formulario

**GA4 y Meta Pixel** se activan con variables de entorno, sin tocar código
(ver `.env.example`):

| Variable | Dónde se saca |
|---|---|
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager → ID del contenedor (`GTM-…`). **En uso: `GTM-KTCXWLNX`**, que adentro tiene GA4 `G-6JQ30M44EB` |
| `NEXT_PUBLIC_GA4_ID` | Solo si no se usa GTM: Google Analytics → ID de medición (`G-…`) |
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

1. **Redes sociales** → crear las cuentas y pegar las URL en `lib/brand.ts` → `social`.
2. **Dirección** → verificar abreviatura, altura y CP (`TODO` en `lib/brand.ts`); que coincida con la sede social de GALPEDAL.
3. **Meta Pixel** → crear el pixel y cargar `NEXT_PUBLIC_META_PIXEL_ID` en Vercel (Google ya está activo vía GTM).
4. **Testimonios** → la sección queda oculta hasta cargar testimonios reales en `proof.testimonials` (los dos diccionarios).
5. **Política de privacidad** → texto base; hacerla revisar por un asesor legal (la versión en inglés aclara que prevalece la española).
6. **Inglés** → traducción propia; conviene que la revise alguien nativo antes de hacer campañas en inglés. La ficha técnica (PDF) está solo en español.

## Desarrollo local

```bash
npm install
npm run dev         # http://localhost:3000
npm run typecheck   # tipos
npm run lint        # lint
npm run build       # build de producción
```

## Deploy

Vercel está conectado al repo (integración de Git): cada push a `main` se
publica en producción (www.evotuc.com) y cada PR genera una vista previa
protegida. Las variables de entorno se cargan en Vercel → Settings →
Environment Variables. Los headers de seguridad están en `next.config.mjs`.
