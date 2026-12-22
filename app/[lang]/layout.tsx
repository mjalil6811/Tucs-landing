import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, Inter, Space_Mono } from "next/font/google";
import { brand } from "@/lib/brand";
import {
  getDictionary,
  htmlLang,
  isLocale,
  localePath,
  locales,
  ogLocale,
  type Locale,
} from "@/lib/i18n";
import { fill } from "@/lib/i18n/format";
import { languageAlternates } from "@/lib/i18n/seo";
import Analytics from "@/components/layout/Analytics";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import "../globals.css";

/* ---------------------------------------------------------------------------
   FUENTES self-hosted vía next/font (se descargan en build, sin requests a
   Google en runtime). Display: Bricolage Grotesque · Texto: Inter · Mono:
   Space Mono (eyebrows, datos y specs).
   --------------------------------------------------------------------------- */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

type Params = { params: { lang: string } };

/** Se generan estáticas todas las combinaciones de idioma; otro idioma → 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: brand.colors.primary,
  width: "device-width",
  initialScale: 1,
};

/*
 * La imagen para redes se genera en app/[lang]/opengraph-image.tsx y el ícono
 * de Apple en app/apple-icon.tsx.
 */
export function generateMetadata({ params }: Params): Metadata {
  if (!isLocale(params.lang)) return {};
  const t = getDictionary(params.lang).meta;
  const title = fill(t.title, { brand: brand.name });

  return {
    metadataBase: new URL(brand.url),
    title: { default: title, template: `%s · ${brand.name}` },
    description: t.description,
    keywords: [...t.keywords, brand.name, brand.partner.name],
    authors: [{ name: brand.name }],
    alternates: {
      canonical: localePath(params.lang, "/"),
      languages: languageAlternates("/"),
    },
    openGraph: {
      type: "website",
      locale: ogLocale[params.lang],
      url: localePath(params.lang, "/"),
      siteName: brand.name,
      title,
      description: t.description,
    },
    twitter: { card: "summary_large_image", title, description: t.description },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
    },
    robots: { index: true, follow: true },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isLocale(params.lang)) notFound();
  const locale: Locale = params.lang;
  const dict = getDictionary(locale);

  return (
    <html lang={htmlLang[locale]} className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        {/* Skip link para accesibilidad (teclado / lectores de pantalla). */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {dict.nav.skip}
        </a>
        <Navbar locale={locale} t={dict.nav} />
        <main id="contenido">{children}</main>
        <Footer locale={locale} dict={dict} />
        <WhatsAppButton t={dict.whatsapp} />
        <Analytics />
      </body>
    </html>
  );
}
