"use client";

import { useEffect, useState } from "react";
import { brand, whatsappLink } from "@/lib/brand";
import type { Dictionary } from "@/lib/i18n";
import { fill } from "@/lib/i18n/format";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { trackEvent } from "@/lib/analytics";

/**
 * Botón flotante de WhatsApp, presente en todas las páginas. Se oculta
 * mientras el formulario de contacto está en pantalla, para no tapar el
 * botón de enviar (ahí el contacto ya está a mano).
 */
export default function WhatsAppButton({ t }: { t: Dictionary["whatsapp"] }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const form = document.getElementById("contacto");
    if (!form || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink(fill(t.floatMessage, { brand: brand.name }))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("contact", { canal: "whatsapp_float" })}
      aria-label={t.floatLabel}
      title={t.floatLabel}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-all duration-300 hover:scale-105 focus-visible:outline-offset-4 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <span className="pointer-events-none absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
