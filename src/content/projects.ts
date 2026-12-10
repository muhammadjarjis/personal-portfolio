import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";
import type { ProjectMeta } from "./types";

type ProjectModule = { default: ComponentType; meta: ProjectMeta };

const workDir = path.join(process.cwd(), "src/content/work");

// Cached so cacheComponents can prerender pages that list projects (the files only change per build).
const getSlugs = async () => {
  "use cache";
  return (await readdir(workDir)).filter((file) => file.endsWith(".mdx")).map((file) => file.slice(0, -4));
};

const load = async (slug: string): Promise<ProjectModule> => {
  const mod = (await import(`./work/${slug}.mdx`)) as ProjectModule;
  if (mod.meta?.slug !== slug) throw new Error(`work/${slug}.mdx: meta.slug must be "${slug}"`);
  if (mod.meta.sourcePrivate && mod.meta.repoUrl) throw new Error(`work/${slug}.mdx: private source with repoUrl`);
  return mod;
};

export const getProjects = async (): Promise<ProjectMeta[]> => {
  const modules = await Promise.all((await getSlugs()).map(load));
  return modules.map((mod) => mod.meta).sort((a, b) => a.order - b.order);
};

export const getProject = async (
  slug: string,
): Promise<{ meta: ProjectMeta; Content: ComponentType } | null> => {
  // Only known slugs reach the dynamic import, so "../x" can never load another file.
  if (!(await getSlugs()).includes(slug)) return null;
  const mod = await load(slug);
  return { meta: mod.meta, Content: mod.default };
};
