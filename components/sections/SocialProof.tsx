"use client";

import { productStats } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

export default function SocialProof({ t }: { t: Dictionary["proof"] }) {
  return (
    <section aria-label={t.statLabels.join(" · ")} className="py-20 sm:py-28">
      <div className="container-evotuc">
        {/* Franja de stats */}
        <Reveal>
          <dl className="grid grid-cols-2 gap-6 rounded-3xl bg-brand-gradient p-8 text-paper sm:grid-cols-4 sm:p-10">
            {productStats.map((stat, i) => (
              <div key={t.statLabels[i]} className="flex flex-col-reverse text-center">
                <dt className="mt-1 text-sm text-paper/80">{t.statLabels[i]}</dt>
                <dd className="font-display text-3xl font-extrabold sm:text-4xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Testimonios: ocultos hasta cargar testimonios reales en lib/i18n. */}
        {t.testimonials.length > 0 && (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {t.testimonials.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.08}>
                <figure className="card h-full">
                  <span aria-hidden className="font-display text-5xl leading-none text-volt">
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 text-lg text-ink">{item.quote}</blockquote>
                  <figcaption className="mt-5 border-t border-ink/10 pt-4">
                    <p className="font-semibold">{item.name}</p>
                    <p className="font-mono text-xs text-muted">{item.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
