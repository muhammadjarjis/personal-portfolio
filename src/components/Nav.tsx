import { profile } from "@/lib/site";
import { TransitionLink } from "@/motion/Transition";

export const Nav = () => (
  <header className="flex h-16 items-center justify-between px-4 sm:px-10">
    <TransitionLink href="/" label="Home" aria-label={`MJ, ${profile.name}, home`} className="font-display text-lg font-extrabold font-stretch-expanded">
      MJ
    </TransitionLink>
    <nav aria-label="Main" className="flex items-center gap-3 text-sm sm:gap-7 sm:text-base">
      <TransitionLink href="/#work" label="Work">
        Work
      </TransitionLink>
      <TransitionLink href="/about">About</TransitionLink>
      <a href="#contact">Contact</a>
      <a href={profile.cvPath} download className="rounded-full bg-ink px-4 py-2 text-bg">
        CV
      </a>
    </nav>
  </header>
);
