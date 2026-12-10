import { getContactEmail, profile } from "@/lib/site";
import { Magnetic } from "@/motion/Magnetic";
import { JakartaClock } from "./JakartaClock";

const linkClass = "rounded-full border border-bg/40 px-5 py-3 hover:border-bg";

export const Footer = () => {
  const email = getContactEmail();

  return (
    <footer id="contact" className="bg-curtain px-5 pt-20 pb-8 text-bg sm:px-10 sm:pt-32">
      <h2 className="max-w-4xl font-display text-5xl leading-[0.95] font-extrabold font-stretch-expanded sm:text-8xl">
        Hiring a frontend engineer? Let&apos;s talk.
      </h2>
      <div className="mt-10 flex flex-wrap gap-3">
        {email && (
          <Magnetic>
            <a href={`mailto:${email}`} className="block rounded-full bg-bg px-6 py-3 text-curtain">
              {email}
            </a>
          </Magnetic>
        )}
        <a href={profile.linkedin} className={linkClass}>
          LinkedIn
        </a>
        <a href={profile.github} className={linkClass}>
          GitHub
        </a>
        <a href={profile.cvPath} download className={linkClass}>
          Download CV
        </a>
      </div>
      <p className="mt-20 text-sm text-curtain-muted">
        <JakartaClock />
        {profile.location}
      </p>
    </footer>
  );
};
