import { brand } from "@/lib/brand";
import Hero from "@/components/sections/Hero";
import AllianceBar from "@/components/sections/AllianceBar";
import UseCases from "@/components/sections/UseCases";
import InvestorModels from "@/components/sections/InvestorModels";
import Vehicle from "@/components/sections/Vehicle";
import Cities from "@/components/sections/Cities";
import SocialProof from "@/components/sections/SocialProof";
import FAQ from "@/components/sections/FAQ";
import ContactCTA from "@/components/sections/ContactCTA";
import SectionDivider from "@/components/ui/SectionDivider";

/** Datos estructurados (SEO / rich results). */
function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    legalName: brand.legalName,
    taxID: brand.cuit,
    url: brand.url,
    description: brand.description,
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
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

/**
 * Home: una landing de una sola página. El orden de las secciones se define
 * acá; Navbar, Footer y el botón de WhatsApp vienen del layout.
 */
export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <AllianceBar />
      <UseCases />
      <InvestorModels />
      <SectionDivider />
      <Vehicle />
      <Cities />
      <SocialProof />
      <FAQ />
      <ContactCTA />
    </>
  );
}
