import type { Metadata } from "next";
import { getDictionary, isLocale, localePath, type Locale } from "@/lib/i18n";
import { languageAlternates } from "@/lib/i18n/seo";
import { partnerInterests } from "@/lib/content";
import PartnersHero from "@/components/sections/PartnersHero";
import AllianceBar from "@/components/sections/AllianceBar";
import InvestorModels from "@/components/sections/InvestorModels";
import Cities from "@/components/sections/Cities";
import ContactCTA from "@/components/sections/ContactCTA";
import SectionDivider from "@/components/ui/SectionDivider";

/*
 * Landing de socios: todo lo de GOU, Fleet Partner y City Partner. La home
 * (app/[lang]/page.tsx) es solo EVOTUC y enlaza acá desde el footer.
 */
type Params = { params: { lang: string } };

function localeOf(lang: string): Locale {
  return isLocale(lang) ? lang : "es";
}

export function generateMetadata({ params }: Params): Metadata {
  const locale = localeOf(params.lang);
  const t = getDictionary(locale).partners.meta;
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: localePath(locale, "/socios"),
      languages: languageAlternates("/socios"),
    },
    openGraph: { url: localePath(locale, "/socios"), title: t.title, description: t.description },
  };
}

export default function Socios({ params }: Params) {
  const locale = localeOf(params.lang);
  const dict = getDictionary(locale);

  return (
    <>
      <PartnersHero t={dict.partners.hero} homeHref={localePath(locale, "/")} />
      <AllianceBar t={dict.alliance} chips={dict.trustChips} showPartner />
      <InvestorModels t={dict.investor} />
      <SectionDivider />
      <Cities t={dict.cities} />
      <ContactCTA
        t={{ ...dict.contact, ...dict.partners.contact }}
        privacyHref={localePath(locale, "/privacidad")}
        options={partnerInterests}
      />
    </>
  );
}
