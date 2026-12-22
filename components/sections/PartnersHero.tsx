import Image from "next/image";
import { brand } from "@/lib/brand";
import type { Dictionary } from "@/lib/i18n";
import PulseLine from "@/components/ui/PulseLine";

/** Portada de /socios: alianza con GOU y las formas de sumarse. */
export default function PartnersHero({ t, homeHref }: { t: Dictionary["partners"]["hero"]; homeHref: string }) {
  return (
    <section id="inicio" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-primary-bright/20 blur-3xl"
      />

      <div className="container-evotuc grid items-center gap-12 lg:grid-cols-2">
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
            {t.title}
          </h1>

          <p className="mt-5 max-w-xl text-lg text-muted">{t.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#invertir" className="btn-volt w-full sm:w-auto">
              {t.ctaPrimary}
            </a>
            <a href="#contacto" className="btn-ghost w-full sm:w-auto">
              {t.ctaSecondary}
            </a>
          </div>

          <p className="mt-6 text-sm">
            <a href={homeHref} className="font-medium text-primary underline-offset-2 hover:underline">
              ← {t.back}
            </a>
          </p>
        </div>

        <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lift ring-1 ring-ink/5">
          <Image
            src="/images/modelos/city-7500-4.jpg"
            alt={t.imageAlt}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      <PulseLine className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full opacity-70" />
    </section>
  );
}
