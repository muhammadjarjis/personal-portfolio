import Image from "next/image";
import { getContactEmail, profile } from "@/lib/site";
import { Greeting } from "@/motion/Greeting";
import { Marquee } from "@/motion/Marquee";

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

type HeroProps = { figureSrc: string };

export const Hero = ({ figureSrc }: HeroProps) => {
  const email = getContactEmail();

  return (
    <section id="hero" className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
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

      <div className="relative mt-auto h-[48svh] min-h-[300px]">
        <Marquee
          className="absolute inset-x-0 bottom-[14%]"
          copy={<span className={nameClass}>{profile.name} —</span>}
        >
          <h1 className={nameClass}>{profile.name} —</h1>
        </Marquee>
        <Image
          src={figureSrc}
          alt={`Illustration of ${profile.name}`}
          width={600}
          height={800}
          preload
          fetchPriority="high"
          className="absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2"
        />
      </div>
    </section>
  );
};
