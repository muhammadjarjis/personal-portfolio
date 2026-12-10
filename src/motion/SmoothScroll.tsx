"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, registerPlugins, ScrollTrigger } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

export const SmoothScroll = () => {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    registerPlugins();

    // GSAP's ticker drives Lenis so ScrollTrigger and smooth scroll share one frame loop.
    const lenis = new Lenis({ autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
};
