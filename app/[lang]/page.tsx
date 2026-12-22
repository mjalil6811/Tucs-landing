import { brand } from "@/lib/brand";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import Hero from "@/components/sections/Hero";
import AllianceBar from "@/components/sections/AllianceBar";
import UseCases from "@/components/sections/UseCases";
import Vehicle from "@/components/sections/Vehicle";
import SocialProof from "@/components/sections/SocialProof";
import FAQ from "@/components/sections/FAQ";
import ContactCTA from "@/components/sections/ContactCTA";
import { mainInterests } from "@/lib/content";

/**
 * Home: solo EVOTUC (vehículos, casos de uso, FAQ, cotización). Todo lo de
 * GOU, Fleet Partner y City Partner vive en /socios (app/[lang]/socios).
 * Landing de una sola página. El orden de las secciones se define
 * acá; Navbar, Footer y el botón de WhatsApp vienen del layout.
 * Cada sección recibe solo su parte del diccionario (`t`).
 */
export default function Home({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) return null; // el layout ya responde 404
  const locale = params.lang;
  const dict = getDictionary(locale);

  return (
    <>
      <StructuredData description={dict.meta.description} />
      <Hero t={dict.hero} />
      <AllianceBar t={dict.alliance} chips={dict.trustChips} />
      <UseCases t={dict.useCases} />
      <Vehicle t={dict.vehicle} />
      <SocialProof t={dict.proof} />
      <FAQ t={dict.faq} />
      <ContactCTA t={dict.contact} privacyHref={localePath(locale, "/privacidad")} options={mainInterests} />
    </>
  );
}

/** Datos estructurados (SEO / rich results). */
function StructuredData({ description }: { description: string }) {
  const json = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    legalName: brand.legalName,
    taxID: brand.cuit,
    url: brand.url,
    description,
    email: brand.email,
    telephone: `+${brand.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address,
      addressCountry: "AR",
    },
    sameAs: Object.values(brand.social).filter(Boolean),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
  );
}
