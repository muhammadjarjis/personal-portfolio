import { profile } from "@/lib/site";

const { experience, education, stats } = profile;

export const Experience = () => (
  <section id="experience" aria-labelledby="experience-heading" className="px-5 py-24 sm:px-10">
    <h2 id="experience-heading" className="mb-8 text-muted">
      Experience
    </h2>

    <div className="grid gap-10 border-t border-ink/15 pt-10">
      <div>
        <p className="font-display text-3xl font-extrabold font-stretch-expanded sm:text-4xl">{experience.company}</p>
        <p className="mt-2 text-lg">{experience.role}</p>
        <p className="text-muted">{experience.period}</p>
        <p className="mt-4 max-w-md text-muted">{experience.summary}</p>
      </div>

      <dl className="grid gap-6 min-[560px]:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-muted">{stat.label}</dt>
            <dd className="font-display text-3xl font-extrabold font-stretch-expanded text-accent xl:text-5xl">
              {stat.value}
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
  </section>
);
