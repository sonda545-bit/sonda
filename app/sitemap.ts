import type { MetadataRoute } from "next";
import { getProjects, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.siteUrl.replace(/\/$/, "");
  return [
    "", "/showreel", "/matte-paint", "/concept",
    ...getProjects().map((p) => `/matte-paint/${p.id}`),
  ].map((path) => ({ url: `${base}${path}` }));
}
