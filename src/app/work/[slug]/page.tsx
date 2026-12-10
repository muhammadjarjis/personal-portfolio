import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Figure } from "@/components/Figure";
import { getProject, getProjects } from "@/content/projects";
import { TransitionLink } from "@/motion/Transition";

// Unknown slugs fall through to notFound() (dynamicParams is not allowed with cacheComponents).
export const generateStaticParams = async () => (await getProjects()).map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: PageProps<"/work/[slug]">): Promise<Metadata> => {
  const project = await getProject((await params).slug);
  if (!project) return {};
  const { title, summary } = project.meta;
  return { title, description: summary, openGraph: { title, description: summary } };
};

const linkClass = "rounded-full border border-ink px-5 py-2";

// params needs a Suspense boundary under cacheComponents. Known slugs are fully prerendered.
// An unknown slug streams the not-found UI with noindex; its status stays 200 because the shell has started.
export default function WorkPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<article className="min-h-svh" aria-busy="true" />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

const CaseStudy = async ({ params }: Pick<PageProps<"/work/[slug]">, "params">) => {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const { meta, Content } = project;
  const projects = await getProjects();
  const next = projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

  return (
    <article className="px-5 pt-12 pb-24 sm:px-10 sm:pt-20">
      <header className="max-w-5xl">
        <p className="text-muted">
          {meta.role}, {meta.year}
        </p>
        <h1 className="mt-3 font-display text-5xl leading-none font-extrabold font-stretch-expanded sm:text-8xl">
          {meta.title}
        </h1>
        <p className="mt-6 max-w-2xl text-xl">{meta.summary}</p>
        <ul aria-label="Skills" className="mt-6 flex flex-wrap gap-2">
          {meta.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-ink/5 px-3 py-1 text-sm">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {meta.liveUrl && (
            <a href={meta.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent px-5 py-2 text-bg">
              Live site
            </a>
          )}
          {meta.repoUrl && (
            <a href={meta.repoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              GitHub
            </a>
          )}
          {meta.sourcePrivate && <span className="text-muted">Source private</span>}
        </div>
      </header>

      <Figure src={meta.illustration} alt={`Illustration for ${meta.title}`} background={meta.accent} />

      <div className="max-w-6xl">
        <Content />
      </div>

      <nav aria-label="Next project" className="mt-24 border-t border-ink/15 pt-10">
        <TransitionLink href={`/work/${next.slug}`} label={next.title} className="group block">
          <span className="text-muted">Next project</span>
          <span className="mt-2 block font-display text-4xl font-extrabold font-stretch-expanded group-hover:text-accent sm:text-7xl">
            {next.title}
          </span>
        </TransitionLink>
      </nav>
    </article>
  );
};
