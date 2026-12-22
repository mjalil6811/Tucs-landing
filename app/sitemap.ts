import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";

/** Agregá acá cada página nueva del sitio. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: brand.url, changeFrequency: "weekly", priority: 1 },
    { url: `${brand.url}/privacidad`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
