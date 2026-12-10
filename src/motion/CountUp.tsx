"use client";

import { useEffect, useRef } from "react";
import { gsap, registerPlugins } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

// Splits "2,350+" into "", "2,350", "+" so only the number counts.
const PARTS = /^(\D*)([\d,]+)(.*)$/;

/**
 * Counts a stat like "2,350+" up from 0 when it scrolls into view.
 * The final value is rendered on the server and read by screen readers; only the visible copy animates.
 */
export const CountUp = ({ value }: { value: string }) => {
  const node = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = node.current;
    const match = PARTS.exec(value);
    if (reduced || !element || !match) return;
    registerPlugins();

    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replaceAll(",", ""));
    const format = (n: number) => `${prefix}${Math.round(n).toLocaleString("en-US")}${suffix}`;
    const counter = { n: 0 };
    element.textContent = format(0);

    const tween = gsap.to(counter, {
      n: target,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: () => (element.textContent = format(counter.n)),
      scrollTrigger: { trigger: element, start: "top 85%", once: true },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      element.textContent = value;
    };
  }, [value, reduced]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={node} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
    </>
  );
};
