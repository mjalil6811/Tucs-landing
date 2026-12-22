"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { brand } from "@/lib/brand";
import { vehicleModel, vehicleRangeKm } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import PulseLine from "@/components/ui/PulseLine";

export default function Hero({ t }: { t: Dictionary["hero"] }) {
  const reduce = useReducedMotion();

  return (
    <section id="inicio" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      {/* Glow violeta de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-primary-bright/20 blur-3xl"
      />

      <div className="container-evotuc grid items-center gap-12 lg:grid-cols-2">
        {/* Columna texto */}
        <div>
          <p className="eyebrow">
            {t.eyebrow}{" "}
            <a
              href={brand.partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              {brand.partner.name}
            </a>
          </p>

          <h1 className="mt-4 text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {t.titleStart} <span className="text-brand-gradient">{t.titleHighlight}</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-muted">{t.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#contacto"
              onClick={() => trackEvent("cta_cotizar", { location: "hero" })}
              className="btn-volt w-full sm:w-auto"
            >
              {t.ctaPrimary}
            </a>
            <a
              href="#casos-de-uso"
              onClick={() => trackEvent("cta_ver_casos", { location: "hero" })}
              className="btn-ghost w-full sm:w-auto"
            >
              {t.ctaSecondary}
            </a>
          </div>

        </div>

        {/* Columna visual: EVOTUC City 7500 (foto de catálogo del fabricante) */}
        <div className="relative">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={reduce ? {} : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lift ring-1 ring-ink/5"
          >
            <Image
              src="/images/evotuc-city7500-hero.jpg"
              alt={t.imageAlt}
              fill
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 bg-gradient-to-t from-ink/75 to-transparent px-5 py-4 font-mono text-xs text-paper/90">
              <span>
                {t.modelLabel} {vehicleModel}
              </span>
              <span className="whitespace-nowrap rounded-full bg-volt px-3 py-1 font-semibold text-ink">
                {vehicleRangeKm} {t.rangeBadge}
              </span>
            </div>
          </motion.div>
          <p className="mt-2 text-right font-mono text-[11px] text-muted">{t.photoNote}</p>
        </div>
      </div>

      {/* Pulso de marca al pie del hero (elemento signature). */}
      <PulseLine className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full opacity-70" />
    </section>
  );
}
