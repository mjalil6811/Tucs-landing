import { brand, whatsappLink } from "@/lib/brand";
import { homeAnchor, localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { fill } from "@/lib/i18n/format";
import Logo from "./Logo";
import { InstagramIcon, LinkedinIcon, FacebookIcon, WhatsAppIcon } from "@/components/ui/Icons";

const socials = [
  { href: brand.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: brand.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: brand.social.facebook, label: "Facebook", Icon: FacebookIcon },
].filter((s) => s.href);

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink pt-16 text-paper">
      <div className="container-evotuc">
        <div className="grid gap-10 border-b border-paper/10 pb-12 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-paper/70">{dict.meta.tagline}</p>
            <p className="mt-4 font-mono text-xs text-paper/50">
              {t.partnerPrefix}{" "}
              <a
                href={brand.partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-volt underline-offset-2 hover:underline"
              >
                {brand.partner.name}
              </a>
            </p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-paper/15 text-paper/80 transition-colors hover:border-volt hover:text-volt"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Navegación */}
          <nav aria-label={t.navTitle}>
            <p className="font-mono text-xs uppercase tracking-wider text-paper/50">{t.navTitle}</p>
            <ul className="mt-4 space-y-2.5">
              {dict.nav.links.map((link) => (
                <li key={link.anchor}>
                  <a
                    href={homeAnchor(locale, link.anchor)}
                    className="text-paper/80 transition-colors hover:text-volt"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={localePath(locale, "/privacidad")}
                  className="text-paper/80 transition-colors hover:text-volt"
                >
                  {t.privacy}
                </a>
              </li>
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-paper/50">{t.contactTitle}</p>
            <ul className="mt-4 space-y-2.5 text-paper/80">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-volt"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {brand.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="transition-colors hover:text-volt">
                  {brand.email}
                </a>
              </li>
              <li className="text-paper/60">{brand.address}</li>
            </ul>
          </div>
        </div>

        <div className="py-6 text-center text-sm text-paper/50">
          <p>
            {fill(t.legal, {
              year,
              legalName: brand.legalName,
              cuit: brand.cuit,
              brand: brand.name,
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
