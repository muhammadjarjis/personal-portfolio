"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { gsap, registerPlugins } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

const STROKES = "path, circle, ellipse, rect, line, polyline, polygon";

/** When a [data-row] inside is hovered or focused, the strokes of its [data-thumb] SVG draw again. */
export const RedrawOnHover = ({ children }: { children: ReactNode }) => {
  const node = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = node.current;
    if (reduced || !element) return;
    registerPlugins();

    const redraw = (event: Event) => {
      const row = event.target instanceof Element ? event.target.closest("[data-row]") : null;
      const strokes = row?.querySelectorAll(`[data-thumb] :is(${STROKES})`);
      if (!strokes?.length) return;
      gsap.fromTo(strokes, { drawSVG: 0 }, { drawSVG: "100%", duration: 0.9, stagger: 0.06, ease: "power2.inOut", overwrite: true });
    };

    // pointerover bubbles, so one listener covers every row; repeated events inside a row are ignored.
    let current: Element | null = null;
    const enter = (event: Event) => {
      const row = event.target instanceof Element ? event.target.closest("[data-row]") : null;
      if (row === current) return;
      current = row;
      redraw(event);
    };
    const leave = () => (current = null);

    element.addEventListener("pointerover", enter);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("focusin", redraw);
    return () => {
      element.removeEventListener("pointerover", enter);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("focusin", redraw);
    };
  }, [reduced]);

  return <div ref={node}>{children}</div>;
};
