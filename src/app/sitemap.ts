import type { MetadataRoute } from "next";
import { getProjects } from "@/content/projects";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const work = (await getProjects()).map(({ slug }) => `/work/${slug}`);
  return ["/", "/about", ...work].map((path) => ({ url: new URL(path, base).href }));
}
