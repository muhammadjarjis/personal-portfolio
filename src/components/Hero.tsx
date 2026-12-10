import { readIllustration } from "@/lib/illustrations";
import { getContactEmail, profile } from "@/lib/site";
import { FloatingProjects, type FloatingProject } from "@/motion/FloatingProjects";
import { Greeting } from "@/motion/Greeting";
import { Marquee } from "@/motion/Marquee";
import { WatchingFigure } from "@/motion/WatchingFigure";
import { Contours } from "./Contours";

const nameClass =
  "whitespace-nowrap pr-[0.3em] font-display text-[26vw] leading-none font-extrabold font-stretch-expanded text-accent sm:text-[16vw]";

/** A small wireframe globe; its meridian turns via CSS, which motion-reduce switches off. */
const Globe = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <ellipse cx="12" cy="12" rx="4" ry="9" className="origin-center [transform-box:fill-box] motion-safe:animate-[globe_4s_linear_infinite]" />
  </svg>
);

// shortcut: the figure must be an SVG in /public/illustrations so its pupils can move; a photo needs next/image again.
type HeroProps = { figureSrc: string; projects: FloatingProject[] };

export const Hero = async ({ figureSrc, projects }: HeroProps) => {
  const email = getContactEmail();
  const figure = await readIllustration(figureSrc);

  return (
    <section id="hero" className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
      <Contours />
      <div className="relative z-10 flex flex-col gap-6 px-5 pt-6 sm:flex-row sm:items-start sm:justify-between sm:px-10 sm:pt-14">
        <p className="flex w-fit items-center gap-2 rounded-full border border-ink/25 px-4 py-2 text-sm">
          <Globe />
          Based in Jakarta · Open to remote
        </p>
        <div className="flex flex-col gap-4 sm:items-end sm:text-right">
          <p className="text-lg text-muted">
            <Greeting />
          </p>
          <p className="-mt-3 text-2xl sm:text-3xl">{profile.role}</p>
          <div className="flex flex-wrap gap-3">
            <a href={profile.cvPath} download className="rounded-full bg-accent px-5 py-3 text-bg">
              Download CV
            </a>
            {email ? (
              <a href={`mailto:${email}`} className="rounded-full border border-ink px-5 py-3">
                Email me
              </a>
            ) : (
              <a href={profile.linkedin} className="rounded-full border border-ink px-5 py-3">
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>

      <FloatingProjects projects={projects} />

      <div className="relative mt-auto h-[48svh] min-h-[300px] sm:absolute sm:inset-x-0 sm:bottom-0 sm:h-[72svh]">
        <Marquee
          className="absolute inset-x-0 bottom-[14%]"
          copy={<span className={nameClass}>{profile.name} —</span>}
        >
          <h1 className={nameClass}>{profile.name} —</h1>
        </Marquee>
        <WatchingFigure
          svg={figure}
          label={`Illustration of ${profile.name}`}
          className="absolute bottom-0 left-1/2 aspect-[3/4] h-full -translate-x-1/2 [&_svg]:size-full"
        />
      </div>
    </section>
  );
};
