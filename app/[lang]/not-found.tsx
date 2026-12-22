"use client";

import { usePathname } from "next/navigation";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

/* 404 con el diseño del sitio. Next no le pasa el idioma: lo toma de la URL. */
export default function NotFound() {
  const pathname = usePathname() ?? "/";
  const locale: Locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
  const t = getDictionary(locale).notFound;

  return (
    <section className="container-evotuc flex min-h-[70vh] flex-col items-start justify-center pb-20 pt-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-balance font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        {t.title}
      </h1>
      <p className="mt-4 text-lg text-muted">{t.body}</p>
      <a href={localePath(locale, "/")} className="btn-volt mt-8">
        {t.cta}
      </a>
    </section>
  );
}
