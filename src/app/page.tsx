import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Profile } from "@/components/Profile";
import { getProjects } from "@/content/projects";
import { WorkList } from "@/components/WorkList";

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Hero figureSrc="/illustrations/owner.svg" projects={projects} />
      <Profile />
      <section id="work" aria-labelledby="work-heading" className="px-5 py-24 sm:px-10">
        <h2 id="work-heading" className="mb-8 text-muted">
          Selected work
        </h2>
        <WorkList projects={projects} />
      </section>
      <Experience />
    </>
  );
}
