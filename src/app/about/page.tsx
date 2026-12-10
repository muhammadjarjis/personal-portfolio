import type { Metadata } from "next";
import Image from "next/image";
import { profile } from "@/lib/site";
import { SplitReveal } from "@/motion/SplitReveal";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.name}, ${profile.role} in Jakarta. Enterprise SaaS, security, maps and data-heavy dashboards.`,
};

// Draft story, reviewed by the owner in Task 14.
export default function AboutPage() {
  return (
    <article className="px-5 pt-12 pb-24 sm:px-10 sm:pt-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,22rem)] lg:gap-24">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl leading-none font-extrabold font-stretch-expanded sm:text-8xl">
            About me
          </h1>
          <SplitReveal className="mt-10 font-display text-2xl leading-snug font-extrabold font-stretch-expanded sm:text-4xl">
            I like the part of frontend where the data is heavy, the rules are strict and the interface still has to feel
            simple.
          </SplitReveal>
          <div className="mt-10 space-y-5 text-lg leading-relaxed">
            <p>
              I studied Informatics at Telkom University in Bandung. In 2022 I joined Jejak.in, a climate-tech startup,
              and wrote the first commit of Carbon ATLAS, the ESG and carbon platform it now sells to banks, energy and
              technology companies.
            </p>
            <p>
              Four years and 2,350+ commits later I own most of its frontend: multi-tenant workspaces, role-based access,
              auth that keeps tokens out of scripts, and maps of satellite and drone data. I work closely with designers
              and product owners and turn Figma into components the team can reuse.
            </p>
            <p>
              Outside work I build small public tools around data I care about: scam messages, forest fires in Indonesia
              and a live globe of earthquakes and fires.
            </p>
          </div>
          <a href={profile.cvPath} download className="mt-10 inline-block rounded-full bg-ink px-6 py-3 text-bg">
            Download CV
          </a>
        </div>
        <Image
          src="/illustrations/owner.svg"
          alt={`Illustration of ${profile.name}`}
          width={600}
          height={800}
          className="h-auto w-full max-w-sm rounded-2xl"
        />
      </div>

      <section id="skills" aria-labelledby="skills-title" className="mt-24 border-t border-ink/15 pt-12">
        <h2 id="skills-title" className="font-display text-3xl font-extrabold font-stretch-expanded sm:text-4xl">
          Skills
        </h2>
        <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {profile.skills.map(({ group, items }) => (
            <div key={group}>
              <dt className="font-semibold">{group}</dt>
              <dd className="mt-1 text-muted">{items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
