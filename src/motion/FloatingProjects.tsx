"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, registerPlugins } from "./gsap";
import { TransitionLink } from "./Transition";
import { useFinePointer } from "./useMediaQuery";
import { useReducedMotion } from "./useReducedMotion";

export type FloatingProject = { slug: string; title: string; illustration: string; accent: string };

// Placed in the empty band between the top row and the name: two cards on each side of the figure, one above its head, one top left.
// depth sets how strongly a card follows the pointer and how fast it drifts on scroll.
const SLOTS = [
  { left: "7%", top: "28%", rotate: -7, depth: 0.6 },
  { left: "20%", top: "45%", rotate: 5, depth: 1 },
  { left: "65%", top: "45%", rotate: -4, depth: 0.8 },
  { left: "82%", top: "33%", rotate: 6, depth: 0.5 },
  { left: "42%", top: "19%", rotate: 3, depth: 0.7 },
  { left: "24%", top: "15%", rotate: -5, depth: 0.9 },
] as const;

/** The projects as small tilted cards around the hero figure. Links to each case study. */
export const FloatingProjects = ({ projects }: { projects: FloatingProject[] }) => {
  const node = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useFinePointer();

  useEffect(() => {
    const list = node.current;
    if (reduced || !list) return;
    registerPlugins();
    const cards = [...list.querySelectorAll<HTMLElement>("[data-card]")];

    const context = gsap.context(() => {
      // One entrance for the set, then each card drifts up at its own speed as the hero scrolls away.
      gsap.from(cards, { autoAlpha: 0, y: 40, scale: 0.9, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.2 });
      cards.forEach((card, index) => {
        gsap.to(card, {
          yPercent: -60 * SLOTS[index].depth,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top top", end: "bottom top", scrub: true },
        });
      });
    }, list);

    if (!finePointer) return () => context.revert();

    const inner = cards.map((card) => card.querySelector<HTMLElement>("[data-card-inner]")!);
    const movers = inner.map((element) => ({
      xTo: gsap.quickTo(element, "x", { duration: 1, ease: "power3" }),
      yTo: gsap.quickTo(element, "y", { duration: 1, ease: "power3" }),
    }));
    const follow = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      movers.forEach(({ xTo, yTo }, index) => {
        xTo(nx * 40 * SLOTS[index].depth);
        yTo(ny * 30 * SLOTS[index].depth);
      });
    };
    window.addEventListener("pointermove", follow);

    return () => {
      window.removeEventListener("pointermove", follow);
      context.revert();
      gsap.set(inner, { x: 0, y: 0 });
    };
  }, [reduced, finePointer]);

  return (
    <ul ref={node} aria-label="Projects" className="pointer-events-none absolute inset-0 hidden md:block">
      {projects.slice(0, SLOTS.length).map((project, index) => {
        const slot = SLOTS[index];
        return (
          <li key={project.slug} data-card className="absolute" style={{ left: slot.left, top: slot.top }}>
            <div data-card-inner>
              <TransitionLink
                href={`/work/${project.slug}`}
                label={project.title}
                className="group pointer-events-auto block w-32 lg:w-40 xl:w-44"
                style={{ rotate: `${slot.rotate}deg` }}
              >
                <span
                  className="block aspect-[4/3] overflow-hidden rounded-xl p-3 shadow-[0_12px_30px_-12px_rgb(27_26_31/0.45)] transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: project.accent }}
                >
                  {/* Decorative: the title below names the link. */}
                  <Image src={project.illustration} alt="" width={160} height={120} className="size-full object-contain" />
                </span>
                <span className="mt-2 block text-sm">{project.title}</span>
              </TransitionLink>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
