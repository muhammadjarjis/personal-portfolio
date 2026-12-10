"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { gsap, registerPlugins } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

/** Moves its content up by `distance` px while it crosses the viewport. Still under reduced motion. */
export const Parallax = ({ distance, children, className }: { distance: number; children: ReactNode; className?: string }) => {
  const node = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = node.current;
    if (reduced || !element) return;
    registerPlugins();
    const tween = gsap.fromTo(
      element,
      { y: distance / 2 },
      { y: -distance / 2, ease: "none", scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.revert();
    };
  }, [distance, reduced]);

  return (
    <div ref={node} className={className}>
      {children}
    </div>
  );
};
