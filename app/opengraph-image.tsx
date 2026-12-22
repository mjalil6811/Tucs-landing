import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";

/*
 * Imagen para compartir en redes (WhatsApp, LinkedIn, Facebook, X).
 * Se genera en el build como PNG de 1200×630: las redes no aceptan SVG.
 * Next la publica en /opengraph-image y la agrega a los meta tags.
 */
export const alt = `${brand.name} · Movilidad eléctrica para pasajeros, delivery y carga`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
            <span>Movilidad eléctrica para</span>
            <span>trasladar, repartir y trabajar.</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, opacity: 0.9 }}>
            {`Importador oficial · Aliado de ${brand.partner.name} · 100% eléctrico`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
