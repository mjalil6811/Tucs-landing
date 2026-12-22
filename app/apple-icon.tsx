import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";

/* Ícono para "Agregar a inicio" en iPhone (iOS no acepta SVG). Mismo dibujo que public/favicon.svg. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: brand.colors.ink }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path
            d="M8 34h12l4-10 6 20 4-10h22"
            fill="none"
            stroke={brand.colors.volt}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
