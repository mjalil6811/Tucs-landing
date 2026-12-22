/**
 * Preselección del interés en el formulario de contacto (#contacto).
 *
 * Los CTA llevan un href real (`?interes=<valor>#contacto`) que funciona sin
 * JS. Con JS, `goToContact` evita la recarga: actualiza la URL, avisa al
 * formulario con un evento y hace scroll hasta #contacto.
 */
import type { Interest } from "@/lib/content";

export const INTEREST_EVENT = "evotuc:interes";

/** Href de un CTA que lleva al formulario con un interés preseleccionado. */
export function contactHref(interest: Interest): string {
  return `?interes=${interest}#contacto`;
}

/** Handler de click: preselecciona el interés y baja al formulario. */
export function goToContact(event: { preventDefault(): void }, interest: Interest): void {
  const target = document.getElementById("contacto");
  if (!target) return; // fuera de la home: dejamos que el href navegue

  event.preventDefault();
  window.history.replaceState(null, "", contactHref(interest));
  window.dispatchEvent(new CustomEvent<Interest>(INTEREST_EVENT, { detail: interest }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
