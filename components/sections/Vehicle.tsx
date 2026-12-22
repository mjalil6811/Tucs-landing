"use client";

import { useState } from "react";
import Image from "next/image";
import { vehicleModels, type VehicleModelId } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import { ArrowIcon, CheckIcon, PdfIcon } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { trackEvent } from "@/lib/analytics";
import { contactHref, goToContact } from "@/lib/contact";

/**
 * Los tres modelos a la venta, con selector (tabs). Datos fijos (código,
 * fotos) en lib/content.ts; textos y specs en el diccionario.
 */
export default function Vehicle({ t }: { t: Dictionary["vehicle"] }) {
  const [active, setActive] = useState<VehicleModelId>(vehicleModels[0].id);
  const [photo, setPhoto] = useState(0);

  const model = vehicleModels.find((m) => m.id === active) ?? vehicleModels[0];
  const text = t.models.find((m) => m.id === active) ?? t.models[0];

  function select(id: VehicleModelId) {
    setActive(id);
    setPhoto(0);
    trackEvent("ver_modelo", { modelo: id });
  }

  return (
    <section id="el-vehiculo" aria-labelledby="el-vehiculo-title" className="bg-ink py-20 text-paper sm:py-28">
      <div className="container-evotuc">
        <SectionHeader id="el-vehiculo-title" dark eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        {/* Selector de modelo */}
        <div
          role="tablist"
          aria-label={t.tabsLabel}
          className="mt-10 grid grid-cols-3 gap-2 rounded-2xl border border-paper/10 bg-paper/[0.04] p-1.5 sm:inline-grid sm:min-w-[36rem]"
        >
          {t.models.map((m) => {
            const selected = m.id === active;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                id={`modelo-tab-${m.id}`}
                aria-selected={selected}
                aria-controls="modelo-panel"
                onClick={() => select(m.id)}
                className={`min-h-[44px] rounded-xl px-3 py-2 text-sm font-semibold transition-colors sm:text-base ${
                  selected ? "bg-volt text-ink" : "text-paper/75 hover:bg-paper/10 hover:text-paper"
                }`}
              >
                {m.tab}
              </button>
            );
          })}
        </div>

        <div
          id="modelo-panel"
          role="tabpanel"
          aria-labelledby={`modelo-tab-${active}`}
          className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start"
        >
          {/* Fotos del modelo */}
          <Reveal key={`foto-${active}`}>
            <div className="rounded-3xl bg-brand-gradient p-6 sm:p-8">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-paper shadow-lift">
                <Image
                  src={model.images[photo]}
                  alt={`${text.alt} (${photo + 1}/${model.images.length})`}
                  fill
                  loading="lazy"
                  sizes="(max-width:1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {model.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setPhoto(i)}
                    aria-label={`${t.photoLabel} ${i + 1}`}
                    aria-pressed={i === photo}
                    className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-paper ring-2 transition ${
                      i === photo ? "ring-volt" : "ring-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={src} alt="" fill loading="lazy" sizes="15vw" className="object-cover" />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-center font-mono text-[11px] text-paper/60">{t.photoNote}</p>
            </div>
          </Reveal>

          {/* Nombre, features y specs */}
          <div>
            <p className="font-mono text-xs text-paper/60">
              {t.modelLabel} {model.code}
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{text.name}</h3>
            <p className="mt-3 text-paper/75">{text.tagline}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {text.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-1.5 rounded-full bg-paper/10 px-3 py-1.5 text-sm text-paper"
                >
                  <CheckIcon className="h-3.5 w-3.5 text-volt" />
                  {f}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-2 gap-3">
              {text.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="h-full rounded-2xl border border-paper/10 bg-paper/[0.04] p-4 transition-colors hover:border-volt/40 sm:p-5"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-paper/60">{spec.label}</dt>
                  <dd className="mt-2 font-mono text-xl font-bold text-volt sm:text-2xl">
                    {spec.value}
                    {spec.unit ? <span className="ml-1 text-sm font-normal text-paper/70">{spec.unit}</span> : null}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={contactHref("vehiculos")}
                onClick={(e) => {
                  trackEvent("cta_cotizar_modelo", { modelo: active });
                  goToContact(e, "vehiculos");
                }}
                className="btn-volt w-full sm:w-auto"
              >
                {t.cta} {text.tab}
                <ArrowIcon className="h-5 w-5" />
              </a>
              <a
                href={text.sheet}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("descarga_ficha", { modelo: active })}
                className="btn-ghost-dark w-full sm:w-auto"
              >
                <PdfIcon className="h-5 w-5" />
                {t.download}
              </a>
            </div>
            <p className="mt-3 font-mono text-xs text-paper/60">{t.specsNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
