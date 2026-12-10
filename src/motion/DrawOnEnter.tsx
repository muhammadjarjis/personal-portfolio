"use client";

import { useEffect, useRef } from "react";
import { gsap, registerPlugins } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

/** Inline SVG whose strokes draw themselves when it scrolls into view. Fully drawn without JS or with reduced motion. */
export const DrawOnEnter = ({ svg, className }: { svg: string; className?: string }) => {
  const node = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = node.current;
    if (reduced || !element) return;
    registerPlugins();

    const strokes = element.querySelectorAll("path, circle, ellipse, rect, line, polyline, polygon");
    const tween = gsap.from(strokes, {
      drawSVG: 0,
      duration: 1.6,
      stagger: 0.12,
      ease: "power2.inOut",
      scrollTrigger: { trigger: element, start: "top 80%" },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.revert();
    };
  }, [reduced]);

  // The SVG comes from our own /public/illustrations files (see Figure), never from user input.
  return <div ref={node} className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
};
