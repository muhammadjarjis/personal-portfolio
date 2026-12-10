import { Magnetic } from "@/motion/Magnetic";
import { SplitReveal } from "@/motion/SplitReveal";
import { TransitionLink } from "@/motion/Transition";

// Draft copy, reviewed by the owner in Task 14.
export const Profile = () => (
  <section aria-label="Profile" className="grid gap-12 px-5 py-24 sm:px-10 sm:py-40 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-24">
    <div className="max-w-4xl">
      <SplitReveal className="font-display text-3xl leading-tight font-extrabold font-stretch-expanded sm:text-5xl">
        I build frontends for products with complex data: enterprise dashboards, maps and apps that have to be secure.
      </SplitReveal>
      <p className="mt-8 max-w-xl text-lg text-muted">
        For four years I have built Carbon ATLAS, a multi-tenant ESG platform, from its first commit. I care about
        access control, performance and interfaces that stay clear when the data gets heavy.
      </p>
    </div>
    <Magnetic strength={0.35} className="justify-self-start lg:justify-self-center">
      <TransitionLink
        href="/about"
        label="About"
        className="flex size-36 items-center justify-center rounded-full bg-curtain text-lg text-bg sm:size-44"
      >
        About me
      </TransitionLink>
    </Magnetic>
  </section>
);
