"use client";

import { type ElementType, type ReactNode, useEffect, useRef } from "react";
import { gsap, registerPlugins, SplitText } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

type SplitRevealProps = { as?: ElementType; id?: string; children: ReactNode; className?: string };

/** Text lights up word by word as it scrolls through view. Plain text without JS or with reduced motion. */
export const SplitReveal = ({ as: Tag = "p", id, children, className }: SplitRevealProps) => {
  const node = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = node.current;
    if (reduced || !element) return;
    registerPlugins();

    // autoSplit re-splits after web fonts load or the width changes; onSplit's tween is rebuilt each time.
    // aria "none": the split words stay readable as plain text, so no aria-label lands on the <p> (prohibited there).
    const split = SplitText.create(element, {
      type: "words",
      aria: "none",
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          // Grey to the element's own ink. #807b74 on the page background is 3.6:1, enough for the large
          // display text this wraps, so words that have not lit up yet still pass contrast.
          { color: "#807b74" },
          {
            color: getComputedStyle(element).color,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: element, start: "top 85%", end: "bottom 55%", scrub: true },
          },
        ),
    });

    return () => split.revert();
  }, [reduced]);

  return (
    <Tag ref={node} id={id} className={className}>
      {children}
    </Tag>
  );
};
