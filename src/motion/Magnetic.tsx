"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { gsap } from "./gsap";
import { useFinePointer } from "./useMediaQuery";
import { useReducedMotion } from "./useReducedMotion";

type MagneticProps = { children: ReactNode; strength?: number; className?: string };

/** Pulls its child toward the pointer and springs back on leave. Off for touch and reduced motion. */
export const Magnetic = ({ children, strength = 0.3, className = "" }: MagneticProps) => {
  const wrapper = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useFinePointer();

  useEffect(() => {
    const node = wrapper.current;
    if (reduced || !finePointer || !node) return;

    const spring = { duration: 0.8, ease: "elastic.out(1, 0.4)" };
    const xTo = gsap.quickTo(node, "x", spring);
    const yTo = gsap.quickTo(node, "y", spring);

    const move = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      xTo((event.clientX - (rect.left + rect.width / 2)) * strength);
      yTo((event.clientY - (rect.top + rect.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };

    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    return () => {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
      leave();
    };
  }, [reduced, finePointer, strength]);

  return (
    <span ref={wrapper} className={`inline-block ${className}`}>
      {children}
    </span>
  );
};
