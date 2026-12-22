import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";
import { locales, localePath } from "@/lib/i18n";
import { languageAlternates } from "@/lib/i18n/seo";

/** Páginas del sitio (sin idioma). Agregá acá cada página nueva. */
const pages = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/socios", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacidad", changeFrequency: "yearly", priority: 0.2 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => `${brand.url}${p === "/" ? "" : p}`;

  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: abs(localePath(locale, page.path)),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(page.path)).map(([k, v]) => [k, abs(v)]),
        ),
      },
    })),
  );
}
