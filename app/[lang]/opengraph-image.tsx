import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { fill } from "@/lib/i18n/format";

/*
 * Imagen para compartir en redes (WhatsApp, LinkedIn, Facebook, X), una por
 * idioma. Se genera en el build como PNG de 1200×630: las redes no aceptan SVG.
 */
export const alt = `${brand.name} · Electric mobility`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default function OpengraphImage({ params }: { params: { lang: string } }) {
  const t = getDictionary(isLocale(params.lang) ? params.lang : "es").meta.og;
  const { primary, primaryBright, volt, ink, paper } = brand.colors;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: ink, padding: 60 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            borderRadius: 32,
            padding: "56px 64px",
            backgroundImage: `linear-gradient(135deg, ${primary} 0%, ${primaryBright} 100%)`,
            color: paper,
          }}
        >
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800, letterSpacing: 4, color: volt }}>
            {brand.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 66, fontWeight: 800, lineHeight: 1.08 }}>
            {t.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 30, opacity: 0.9 }}>
            {fill(t.footer, { partner: brand.partner.name })}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
