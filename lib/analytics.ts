/**
 * Helpers de tracking para Google (GTM o GA4) + Meta Pixel.
 * Los eventos se disparan en cada CTA. Si no hay IDs configurados en
 * lib/brand.ts, las funciones no hacen nada (no rompen en dev/preview).
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Registra una conversión/CTA.
 * - Google: gtag("event") llega a GA4 (directo o vía el Google tag de GTM).
 *   Además se empuja { event } al dataLayer para poder armar disparadores
 *   personalizados en GTM. Cada sistema ignora el formato del otro: no duplica.
 * - Meta: eventos estándar Lead / Contact; el resto como trackCustom.
 * @param name  Nombre del evento (p.ej. "cta_cotizar").
 * @param params Parámetros extra opcionales.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...params });
  }

  if (typeof window.fbq === "function") {
    if (name === "lead" || name === "contact") {
      window.fbq("track", name === "lead" ? "Lead" : "Contact", params);
    } else {
      window.fbq("trackCustom", name, params);
    }
  }
}
