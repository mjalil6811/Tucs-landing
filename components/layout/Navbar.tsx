"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { brand } from "@/lib/brand";
import { localePath, locales, type Dictionary, type Locale } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { GlobeIcon } from "@/components/ui/Icons";

/** Ruta sin el prefijo de idioma: "/en/privacidad" → "/privacidad", "/en" → "/". */
function basePath(pathname: string): string {
  const stripped = pathname.replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), "");
  return stripped || "/";
}

/**
 * Navbar sticky translúcido. Cambia a fondo sólido al hacer scroll.
 * Menú mobile accesible (Escape cierra, bloquea el scroll de fondo) y
 * selector de idioma que mantiene la página y la sección actual.
 */
export default function Navbar({ locale, t }: { locale: Locale; t: Dictionary["nav"] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const otherLocale = locales.find((l) => l !== locale) ?? locale;
  const current = basePath(pathname);
  const switchHref = localePath(otherLocale, current);

  // En /socios el menú apunta a las secciones de esa página; en el resto, a la home.
  const onPartners = current === "/socios";
  const links = onPartners ? t.partnerLinks : t.links;
  const anchorBase = localePath(locale, onPartners ? "/socios" : "/");
  const anchor = (id: string) => `${anchorBase}#${id}`;
  const cta = onPartners ? t.partnerCta : t.cta;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú mobile abierto: Escape lo cierra y el fondo no scrollea.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const languageLink = (className: string) => (
    <a
      href={switchHref}
      hrefLang={otherLocale}
      lang={otherLocale}
      aria-label={t.language.switchTo}
      title={t.language.switchTo}
      onClick={(e) => {
        // Mantiene la sección en la que estaba (#contacto, #faq…).
        if (window.location.hash) {
          e.preventDefault();
          window.location.href = switchHref + window.location.hash;
        }
        trackEvent("cambio_idioma", { a: otherLocale });
      }}
      className={className}
    >
      <GlobeIcon className="h-3.5 w-3.5" />
      {otherLocale.toUpperCase()}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-ink/10 bg-paper/85 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <nav className="container-evotuc flex h-16 items-center justify-between gap-4" aria-label={t.mainLabel}>
        <a href={`${localePath(locale, "/")}#inicio`} aria-label={`${t.home} · ${brand.name}`}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-7">
          {links.map((link) => (
            <li key={link.anchor}>
              <a
                href={anchor(link.anchor)}
                className="text-sm font-medium text-ink/80 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {languageLink(
            "inline-flex h-10 items-center gap-1.5 rounded-xl border border-ink/15 px-3 font-mono text-xs font-bold text-ink/80 transition-colors hover:border-primary hover:text-primary",
          )}
          <a
            href={anchor("contacto")}
            onClick={() => trackEvent("cta_cotizar", { location: "navbar" })}
            className="hidden btn-volt px-5 py-2.5 text-sm sm:inline-flex"
          >
            {cta}
          </a>

          {/* Toggle mobile */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-5" aria-hidden>
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-ink transition-transform ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-5 bg-ink transition-transform ${
                  open ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Menú mobile */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-ink/10 bg-paper/95 backdrop-blur-lg transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[32rem]" : "max-h-0"
        }`}
        hidden={!open}
      >
        <ul className="container-evotuc flex flex-col gap-1 py-3">
          {links.map((link) => (
            <li key={link.anchor}>
              <a
                href={anchor(link.anchor)}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-base font-medium text-ink/85 hover:bg-ink/5"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="px-1 pt-2">
            <a
              href={anchor("contacto")}
              onClick={() => {
                setOpen(false);
                trackEvent("cta_cotizar", { location: "navbar_mobile" });
              }}
              className="btn-volt w-full"
            >
              {cta}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

