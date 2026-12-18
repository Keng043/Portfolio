import type { MetadataRoute } from "next";
import { PROJECT_DETAILS } from "@/data/projectDetails";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  if (!base) return [];
  return ["/", ...PROJECT_DETAILS.map((project) => `/projects/${project.slug}`)]
    .map((path) => ({ url: new URL(path, base).href }));
}
