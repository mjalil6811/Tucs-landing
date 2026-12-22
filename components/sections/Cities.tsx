"use client";

import Image from "next/image";
import { brand } from "@/lib/brand";
import { cityStatValues, vehicleModel } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import { fill } from "@/lib/i18n/format";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import { trackEvent } from "@/lib/analytics";
import { contactHref, goToContact } from "@/lib/contact";

export default function Cities({ t }: { t: Dictionary["cities"] }) {
  const [first, second] = t.cities;

  return (
    <section id="para-ciudades" aria-labelledby="para-ciudades-title" className="bg-ink pb-20 text-paper sm:pb-28">
      <div className="container-evotuc">
        {/* Separador sutil con la sección anterior (mismo fondo oscuro). */}
        <div className="mb-20 h-px bg-gradient-to-r from-transparent via-paper/15 to-transparent sm:mb-28" />

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow text-volt">{t.eyebrow}</p>
            <h2
              id="para-ciudades-title"
              className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
              {t.title}
            </h2>
            <p className="mt-5 text-lg text-paper/80">
              {t.bodyStart} <span className="font-semibold text-volt">{brand.partner.name}</span>{" "}
              {t.bodyOperating} <strong className="text-paper">{first}</strong> {t.and}{" "}
              <strong className="text-paper">{second}</strong>
              {t.bodyEnd}
            </p>

            <a
              href={contactHref("operar_ciudad")}
              onClick={(e) => {
                trackEvent("cta_operar_ciudad", { location: "cities" });
                goToContact(e, "operar_ciudad");
              }}
              className="btn-volt mt-8 w-full sm:w-auto"
            >
              {t.cta}
            </a>
          </Reveal>

          <Reveal>
            {/* Foto de operación real EVOTUC branded */}
            <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
              <Image
                src="/images/evotuc-operacion-branded.jpg"
                alt={t.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {cityStatValues.map((value, i) => (
                <div
                  key={t.statLabels[i]}
                  className="rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 text-center"
                >
                  <p className="font-display text-3xl font-extrabold text-volt sm:text-4xl">
                    <Counter to={value} />
                  </p>
                  <p className="mt-2 text-xs text-paper/70">{t.statLabels[i]}</p>
                </div>
              ))}
            </div>

            {/* Próximas ciudades */}
            <div className="mt-6 rounded-2xl border border-paper/10 bg-paper/[0.04] p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-paper/60">{t.pipelineTitle}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {t.pipeline.map((city) => (
                  <li key={city} className="rounded-full bg-primary/30 px-3 py-1.5 text-sm text-paper">
                    {city}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 font-mono text-[11px] leading-relaxed text-paper/50">
              {fill(t.footnote, { model: vehicleModel, partner: brand.partner.name })}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
