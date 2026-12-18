import type { MetadataRoute } from "next";
import { PROGRAMMES } from "@/lib/programmes";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/programmes", "/learning-experience", "/corporate-training", "/insights", "/news-events", "/contact"];
  return [...pages, ...PROGRAMMES.map((p) => `/programmes/${p.slug}`)].map((u) => ({ url: `${SITE.url}${u}`, lastModified: new Date() }));
}
