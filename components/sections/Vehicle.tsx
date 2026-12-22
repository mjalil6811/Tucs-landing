"use client";

import Image from "next/image";
import { vehicleModel } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import { CheckIcon, PdfIcon } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { trackEvent } from "@/lib/analytics";

export default function Vehicle({ t }: { t: Dictionary["vehicle"] }) {
  return (
    <section id="el-vehiculo" aria-labelledby="el-vehiculo-title" className="bg-ink py-20 text-paper sm:py-28">
      <div className="container-evotuc">
        <SectionHeader
          id="el-vehiculo-title"
          dark
          eyebrow={t.eyebrow}
          title={t.title}
          aside={
            <span className="rounded-full border border-paper/20 px-4 py-1.5 font-mono text-xs text-paper/80">
              {t.modelLabel} {vehicleModel}
            </span>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          {/* Visual: foto de catálogo del EVOTUC City 7500 */}
          <Reveal>
            <div className="rounded-3xl bg-brand-gradient p-6 sm:p-8">
              <div className="relative aspect-square overflow-hidden rounded-2xl shadow-lift">
                <Image
                  src="/images/evotuc-city7500-vehiculo.jpg"
                  alt={t.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width:1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-center font-mono text-[11px] text-paper/60">{t.photoNote}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {t.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-1.5 rounded-full bg-ink/30 px-3 py-1.5 text-sm text-paper"
                  >
                    <CheckIcon className="h-3.5 w-3.5 text-volt" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Specs grid */}
          <div>
            <dl className="grid grid-cols-2 gap-3">
              {t.specs.map((spec, i) => (
                <Reveal key={spec.label} delay={i * 0.04}>
                  <div className="h-full rounded-2xl border border-paper/10 bg-paper/[0.04] p-4 transition-colors hover:border-volt/40 sm:p-5">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-paper/60">{spec.label}</dt>
                    <dd className="mt-2 font-mono text-xl font-bold text-volt sm:text-2xl">
                      {spec.value}
                      {spec.unit ? (
                        <span className="ml-1 text-sm font-normal text-paper/70">{spec.unit}</span>
                      ) : null}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>

            <div className="mt-8">
              <a
                href="/ficha-tecnica.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("descarga_ficha", { modelo: vehicleModel })}
                className="btn-volt w-full sm:w-auto"
              >
                <PdfIcon className="h-5 w-5" />
                {t.download}
              </a>
              <p className="mt-3 font-mono text-xs text-paper/60">{t.downloadNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
