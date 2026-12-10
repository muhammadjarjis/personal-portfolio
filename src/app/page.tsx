import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Profile } from "@/components/Profile";
import { SectionHeading } from "@/components/SectionHeading";
import { getProjects } from "@/content/projects";
import { WorkList } from "@/components/WorkList";
import { readIllustration } from "@/lib/illustrations";

export default async function Home() {
  const projects = await getProjects();
  const thumbnails = Object.fromEntries(
    await Promise.all(
      projects.map(
        async ({ slug, illustration }) =>
          [slug, await readIllustration(illustration)] as const,
      ),
    ),
  );

  return (
    <>
      <Hero figureSrc="/illustrations/owner.svg" projects={projects} />
      <Profile />
      <section
        id="work"
        aria-labelledby="work-heading"
        className="px-5 py-24 sm:px-10"
      >
        <SectionHeading id="work-heading">Selected work</SectionHeading>
        <WorkList projects={projects} thumbnails={thumbnails} />
      </section>
      <Experience />
    </>
  );
}
