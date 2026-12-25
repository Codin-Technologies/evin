import type { MetadataRoute } from "next";
import { published } from "@/lib/insights";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/about/approach", "/about/frameworks", "/about/roundtable", "/programmes", "/insights", "/news-events", "/contact"];
  const insights = published().filter((i) => i.href).map((i) => i.href!);
  return [...pages, ...insights].map((u) => ({ url: `${SITE.url}${u}`, lastModified: new Date() }));
}
