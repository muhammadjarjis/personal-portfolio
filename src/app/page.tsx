import { Hero } from "@/components/Hero";
import { Profile } from "@/components/Profile";
import { getProjects } from "@/content/projects";
import { TransitionLink } from "@/motion/Transition";

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Hero figureSrc="/illustrations/owner.svg" />
      <Profile />
      {/* Plain list until the WorkList component (Task 9) replaces it. */}
      <section id="work" className="px-5 py-24 sm:px-10">
        <h2 className="text-muted">Selected work</h2>
        <ul className="mt-6">
          {projects.map((project) => (
            <li key={project.slug} className="border-t border-ink/15 py-6">
              <TransitionLink href={`/work/${project.slug}`} className="font-display text-3xl font-extrabold font-stretch-expanded sm:text-5xl">
                {project.title}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
