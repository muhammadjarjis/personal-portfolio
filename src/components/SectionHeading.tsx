import { SplitReveal } from "@/motion/SplitReveal";

/** The big opener for a home section; words light up as it scrolls in. */
export const SectionHeading = ({ id, children }: { id: string; children: string }) => (
  <SplitReveal
    as="h2"
    id={id}
    className="mb-10 font-display text-5xl leading-none font-extrabold font-stretch-expanded sm:mb-14 sm:text-8xl"
  >
    {children}
  </SplitReveal>
);
