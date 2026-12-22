import type { ReactNode } from "react";
import Reveal from "./Reveal";

/**
 * Encabezado estándar de sección: rótulo (eyebrow) + título + bajada.
 * Usarlo en toda sección nueva para mantener la misma jerarquía visual.
 * `aside` se muestra a la derecha del título en desktop (p. ej. un badge).
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  center = false,
  aside,
  id,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  center?: boolean;
  aside?: ReactNode;
  /** id del <h2>, para aria-labelledby de la sección. */
  id?: string;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : ""}>
      <p className={`eyebrow ${dark ? "text-volt" : ""}`}>{eyebrow}</p>
      <div className={`mt-3 flex flex-wrap items-end gap-4 ${center ? "justify-center" : "justify-between"}`}>
        <h2
          id={id}
          className="max-w-2xl text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
        >
          {title}
        </h2>
        {aside}
      </div>
      {subtitle ? (
        <p className={`mt-4 max-w-2xl text-lg ${dark ? "text-paper/80" : "text-muted"} ${center ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
