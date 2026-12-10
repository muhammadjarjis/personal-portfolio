import type { ProjectMeta } from "@/content/types";
import { RedrawOnHover } from "@/motion/RedrawOnHover";
import { TransitionLink } from "@/motion/Transition";

type WorkListProps = { projects: ProjectMeta[]; thumbnails: Record<string, string> };

export const WorkList = ({ projects, thumbnails }: WorkListProps) => (
  <RedrawOnHover>
    <ul className="work-list border-b border-ink/15">
      {projects.map((project) => (
        <li key={project.slug} className="border-t border-ink/15">
          <TransitionLink
            href={`/work/${project.slug}`}
            label={project.title}
            data-slug={project.slug}
            data-row
            className="group flex items-center gap-5 py-7 transition-opacity duration-300 sm:gap-8 sm:py-10"
          >
            {/* Decorative: the title names the link. The SVG is our own file, inlined so its strokes can redraw. */}
            <span
              data-thumb
              aria-hidden="true"
              className="aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-xl p-2 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3 group-focus-visible:scale-110 motion-reduce:transition-none sm:w-36 sm:p-3 [&_svg]:size-full"
              style={{ backgroundColor: project.accent }}
              dangerouslySetInnerHTML={{ __html: thumbnails[project.slug] ?? "" }}
            />
            <span className="flex min-w-0 flex-1 flex-col gap-2 transition-transform duration-500 ease-out group-hover:translate-x-3 motion-reduce:transition-none">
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
  </RedrawOnHover>
);
