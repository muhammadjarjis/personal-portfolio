import { TransitionLink } from "@/motion/Transition";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] flex-col items-start justify-center gap-6 px-5 sm:px-10">
      <h1 className="font-display text-5xl leading-none font-extrabold font-stretch-expanded sm:text-8xl">
        Page not found
      </h1>
      <p className="max-w-md text-lg text-muted">This page does not exist. The work and the CV are on the home page.</p>
      <TransitionLink href="/" label="Home" className="rounded-full bg-ink px-6 py-3 text-bg">
        Back to home
      </TransitionLink>
    </section>
  );
}
