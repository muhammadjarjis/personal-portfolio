"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap";
import { useFinePointer } from "./useMediaQuery";
import { useReducedMotion } from "./useReducedMotion";

// How far a pupil may move inside its lens, in SVG user units (the lenses are about 25 units in radius).
const REACH = 7;

type WatchingFigureProps = { svg: string; label: string; className?: string };

/**
 * The owner illustration, inlined so the elements marked data-pupil can follow the pointer.
 * Still on touch devices and with reduced motion.
 */
export const WatchingFigure = ({ svg, label, className }: WatchingFigureProps) => {
  const node = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useFinePointer();

  useEffect(() => {
    const element = node.current;
    if (reduced || !finePointer || !element) return;

    const pupils = [...element.querySelectorAll<SVGGraphicsElement>("[data-pupil]")].map((pupil) => ({
      pupil,
      xTo: gsap.quickTo(pupil, "x", { duration: 0.4, ease: "power3" }),
      yTo: gsap.quickTo(pupil, "y", { duration: 0.4, ease: "power3" }),
    }));

    const look = (event: PointerEvent) => {
      for (const { pupil, xTo, yTo } of pupils) {
        const box = pupil.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        // Ease into the full reach over the first 200px so the eyes settle when the pointer is close.
        const reach = REACH * Math.min(1, distance / 200);
        xTo((dx / distance) * reach);
        yTo((dy / distance) * reach);
      }
    };

    window.addEventListener("pointermove", look);
    return () => {
      window.removeEventListener("pointermove", look);
      gsap.set(pupils.map(({ pupil }) => pupil), { x: 0, y: 0 });
    };
  }, [reduced, finePointer]);

  // The SVG is our own file from /public/illustrations (see readIllustration), never user input.
  return <div ref={node} role="img" aria-label={label} className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
};
