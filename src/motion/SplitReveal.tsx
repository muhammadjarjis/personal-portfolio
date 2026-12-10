"use client";

import { type ElementType, type ReactNode, useEffect, useRef } from "react";
import { gsap, registerPlugins, SplitText } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

type SplitRevealProps = { as?: ElementType; children: ReactNode; className?: string };

/** Text lights up word by word as it scrolls through view. Plain text without JS or with reduced motion. */
export const SplitReveal = ({ as: Tag = "p", children, className }: SplitRevealProps) => {
  const node = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = node.current;
    if (reduced || !element) return;
    registerPlugins();

    // autoSplit re-splits after web fonts load or the width changes; onSplit's tween is rebuilt each time.
    const split = SplitText.create(element, {
      type: "words",
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: element, start: "top 85%", end: "bottom 55%", scrub: true },
          },
        ),
    });

    return () => split.revert();
  }, [reduced]);

  return (
    <Tag ref={node} className={className}>
      {children}
    </Tag>
  );
};
