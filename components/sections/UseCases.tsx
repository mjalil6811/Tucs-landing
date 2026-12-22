"use client";

import Image from "next/image";
import { useCaseMedia } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import { useCaseIcons, ArrowIcon } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { trackEvent } from "@/lib/analytics";
import { contactHref, goToContact } from "@/lib/contact";

/**
 * Casos de uso. En el celular es un carrusel horizontal (scroll-snap) para no
 * apilar 6 tarjetas altas; desde tablet es una grilla.
 */
export default function UseCases({ t }: { t: Dictionary["useCases"] }) {
  return (
    <section id="casos-de-uso" aria-labelledby="casos-de-uso-title" className="py-20 sm:py-28">
      <div className="container-evotuc">
        <SectionHeader id="casos-de-uso-title" eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <p className="mt-8 font-mono text-xs text-muted sm:hidden" aria-hidden>
          {t.swipeHint} →
        </p>

        <ul className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {t.items.map((uc, i) => {
            const media = useCaseMedia[uc.id];
            const Icon = useCaseIcons[media.icon];
            const cover = media.fit === "cover";
            return (
              <li key={uc.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
                <Reveal className="h-full" delay={i * 0.06}>
                  <article className="card group flex h-full flex-col hover:-translate-y-1 hover:shadow-lift">
                    <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-xl bg-primary/5">
                      <Image
                        src={media.image}
                        alt={uc.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width:640px) 82vw, (max-width:1024px) 50vw, 33vw"
                        className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                          cover ? "object-cover" : "object-contain p-5"
                        }`}
                      />
                    </div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-paper">
                      <Icon />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold">{uc.title}</h3>
                    <p className="mt-2 flex-1 text-muted">{uc.copy}</p>
                    <a
                      href={contactHref(media.interest)}
                      onClick={(e) => {
                        trackEvent("cta_caso_de_uso", { caso: uc.id });
                        goToContact(e, media.interest);
                      }}
                      className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-primary transition-colors hover:text-primary-bright"
                    >
                      {uc.cta}
                      <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
