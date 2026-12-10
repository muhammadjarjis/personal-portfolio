"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { EASE, gsap, registerPlugins, ScrollTrigger } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

const LOOP_SECONDS = 28;
const MAX_BOOST = 5;

type MarqueeProps = {
  /** The real content (e.g. the h1). */
  children: ReactNode;
  /** A visual copy for the seamless loop; hidden from assistive tech. */
  copy: ReactNode;
  className?: string;
};

/** Endless horizontal loop whose speed and direction follow scroll velocity. Static under reduced motion. */
export const Marquee = ({ children, copy, className = "" }: MarqueeProps) => {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = track.current;
    if (reduced || !node) return;
    registerPlugins();

    const loop = gsap.to(node, { xPercent: -50, ease: "none", duration: LOOP_SECONDS, repeat: -1 });
    loop.totalTime(loop.duration() * 100); // headroom so a negative timeScale can play backwards
    let direction = 1;
    const settle = () => gsap.to(loop, { timeScale: direction, duration: 1.2, ease: EASE, overwrite: true });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (loop.paused()) return;
        direction = self.direction;
        const boost = gsap.utils.clamp(1, MAX_BOOST, 1 + Math.abs(self.getVelocity()) / 400);
        gsap.to(loop, { timeScale: direction * boost, duration: 0.2, overwrite: true, onComplete: settle });
      },
    });

    // No reason to keep a huge line of type moving once the hero has scrolled away.
    const visibility = ScrollTrigger.create({
      trigger: node,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
    });

    return () => {
      visibility.kill();
      trigger.kill();
      gsap.killTweensOf(loop);
      loop.kill();
      gsap.set(node, { clearProps: "transform" });
    };
  }, [reduced]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={track} data-marquee-track className="flex w-max">
        <div className="shrink-0">{children}</div>
        <div className="shrink-0" aria-hidden="true">
          {copy}
        </div>
      </div>
    </div>
  );
};
