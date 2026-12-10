import Image from "next/image";
import type { ProjectMeta } from "@/content/types";
import { CursorPreview } from "@/motion/CursorPreview";
import { TransitionLink } from "@/motion/Transition";

export const WorkList = ({ projects }: { projects: ProjectMeta[] }) => (
  <CursorPreview items={projects.map(({ slug, title, illustration, accent }) => ({ slug, title, illustration, accent }))}>
    <ul className="work-list border-b border-ink/15">
      {projects.map((project) => (
        <li key={project.slug} className="border-t border-ink/15">
          <TransitionLink
            href={`/work/${project.slug}`}
            label={project.title}
            data-slug={project.slug}
            data-row
            className="flex items-center gap-5 py-7 transition-opacity duration-300 sm:py-10"
          >
            {/* Touch screens get a static thumbnail; mouse users get the cursor card instead. */}
            <span
              className="size-16 shrink-0 overflow-hidden rounded-xl pointer-fine:hidden"
              style={{ backgroundColor: project.accent }}
            >
              <Image src={project.illustration} alt="" width={64} height={64} className="size-full p-2" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-display text-3xl font-extrabold font-stretch-expanded sm:text-6xl">
                  {project.title}
                </span>
                <span className="shrink-0 text-sm text-muted sm:text-base">{project.year}</span>
              </span>
              <span className="text-sm text-muted sm:text-base">{project.tags.join(" · ")}</span>
            </span>
          </TransitionLink>
        </li>
      ))}
    </ul>
  </CursorPreview>
);
