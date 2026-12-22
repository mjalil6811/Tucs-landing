"use client";

import { useReducedMotion } from "framer-motion";

/**
 * ELEMENTO SIGNATURE de EVOTUC: "el pulso eléctrico / el silencio".
 * El tuk-tuk eléctrico ya no hace "tuk-tuk": va en silencio. Esta onda de pulso
 * en lima se usa en los divisores de sección (ver SectionDivider).
 *
 * Respeta prefers-reduced-motion: si está activo, muestra la línea estática.
 */
const PATH = "M0,20 L160,20 180,12 200,28 220,20 380,20 400,12 420,28 440,20 600,20";
const COLOR = "rgb(var(--color-volt))";

export default function PulseLine({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      className={className}
      viewBox="0 0 600 40"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Base tenue para dar continuidad a la línea. */}
      <path d={PATH} stroke={COLOR} strokeOpacity="0.25" strokeWidth={3} />
      {/* Pulso animado que "viaja" a lo largo de la línea. */}
      <path
        d={PATH}
        stroke={COLOR}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="60 540"
        className={reduce ? "" : "animate-pulse-dash"}
        style={{ filter: "drop-shadow(0 0 6px rgba(198,242,78,0.6))" }}
      />
    </svg>
  );
}
