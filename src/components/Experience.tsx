import { profile } from "@/lib/site";
import { CountUp } from "@/motion/CountUp";
import { Contours } from "./Contours";
import { SectionHeading } from "./SectionHeading";

const { experience, education, stats } = profile;

export const Experience = () => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="relative overflow-hidden px-5 py-24 sm:px-10"
  >
    <Contours
      hills={[
        {
          cx: 1380,
          cy: 720,
          radius: 36,
          gap: 50,
          rings: 7,
          squash: 0.75,
          phase: 4.2,
        },
      ]}
    />
    <div className="relative">
      <SectionHeading id="experience-heading">Experience</SectionHeading>

      <div className="grid gap-10 border-t border-ink/15 pt-10">
        <div>
          <p className="font-display text-3xl font-extrabold font-stretch-expanded sm:text-4xl">
            {experience.company}
          </p>
          <p className="mt-2 text-lg">{experience.role}</p>
          <p className="text-muted">{experience.period}</p>
          <p className="mt-4 max-w-md text-muted">{experience.summary}</p>
        </div>

        <dl className="grid gap-6 min-[560px]:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end gap-1"
            >
              <dt className="text-muted">{stat.label}</dt>
              <dd className="font-display text-3xl font-extrabold font-stretch-expanded text-accent xl:text-5xl">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="mt-12 grid gap-4 border-t border-ink/15 pt-8 sm:grid-cols-2">
        {education.map((item) => (
          <li key={item.degree}>
            <p className="text-lg">{item.school}</p>
            <p className="text-muted">
              {item.degree}, {item.period}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
