import type { Metadata } from "next";
import { brand } from "@/lib/brand";
import { getDictionary, isLocale, localePath, type Locale } from "@/lib/i18n";
import { fill } from "@/lib/i18n/format";
import { languageAlternates } from "@/lib/i18n/seo";

/*
 * Política de privacidad (Ley 25.326). El formulario de #contacto junta datos
 * personales, así que el sitio necesita esta página. Los textos están en
 * lib/i18n (privacy). Los servicios se listan según lib/brand.ts → integrations:
 * si se activa Formspree, GA4 o Meta Pixel, aparecen acá solos.
 */
type Params = { params: { lang: string } };

function localeOf(lang: string): Locale {
  return isLocale(lang) ? lang : "es";
}

export function generateMetadata({ params }: Params): Metadata {
  const locale = localeOf(params.lang);
  const t = getDictionary(locale).privacy;
  return {
    title: t.title,
    description: fill(t.metaDescription, { brand: brand.name }),
    alternates: {
      canonical: localePath(locale, "/privacidad"),
      languages: languageAlternates("/privacidad"),
    },
  };
}

export default function Privacidad({ params }: Params) {
  const t = getDictionary(localeOf(params.lang)).privacy;
  const { formspreeEndpoint, gtmId, ga4Id, metaPixelId } = brand.integrations;
  const googleAnalytics = !!(gtmId || ga4Id);
  const vars = {
    brand: brand.name,
    legalName: brand.legalName,
    cuit: brand.cuit,
    address: brand.address,
    domain: brand.url.replace(/^https?:\/\//, ""),
  };

  const trackers = [googleAnalytics && t.trackingNames.ga4, metaPixelId && t.trackingNames.meta].filter(
    Boolean,
  ) as string[];

  const services = [
    t.services.whatsapp,
    formspreeEndpoint && t.services.formspree,
    t.services.vercel,
    googleAnalytics && t.services.ga4,
    metaPixelId && t.services.meta,
  ].filter(Boolean) as string[];

  // "{email}" se reemplaza por un link real.
  const [rightsBefore, rightsAfter] = t.rights.split("{email}");

  return (
    <article className="container-evotuc max-w-3xl pb-20 pt-28 sm:pt-32">
      <p className="eyebrow">{t.eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{t.title}</h1>
      <p className="mt-3 font-mono text-xs text-muted">
        {t.updatedLabel} {t.updated}
      </p>
      {t.translationNote ? (
        <p className="mt-4 rounded-xl bg-primary/5 p-4 text-sm text-ink/80">{t.translationNote}</p>
      ) : null}

      <div className="mt-10 space-y-8 text-ink/85 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <section>
          <h2>{t.whoTitle}</h2>
          <p>{fill(t.who, vars)}</p>
        </section>

        <section>
          <h2>{t.dataTitle}</h2>
          <p>{t.dataForm}</p>
          <p>{t.dataMessages}</p>
          {trackers.length > 0 ? (
            <p>{fill(t.dataTracking, { services: trackers.join(t.trackingNames.and) })}</p>
          ) : null}
        </section>

        <section>
          <h2>{t.useTitle}</h2>
          <ul>
            {t.uses.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          <p>{t.noSale}</p>
        </section>

        <section>
          <h2>{t.shareTitle}</h2>
          <p>{t.shareIntro}</p>
          <ul>
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p>{t.abroad}</p>
        </section>

        <section>
          <h2>{t.retentionTitle}</h2>
          <p>{t.retention}</p>
        </section>

        <section>
          <h2>{t.rightsTitle}</h2>
          <p>
            {rightsBefore}
            <a href={`mailto:${brand.email}`} className="font-semibold text-primary underline">
              {brand.email}
            </a>
            {rightsAfter}
          </p>
          <p className="rounded-xl bg-ink/5 p-4 text-sm text-muted">{t.authority}</p>
        </section>

        <section>
          <h2>{t.changesTitle}</h2>
          <p>{t.changes}</p>
        </section>
      </div>
    </article>
  );
}
