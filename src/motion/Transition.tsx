"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  type AnchorHTMLAttributes,
  createContext,
  type MouseEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { EASE, gsap, registerPlugins } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

type Phase = "idle" | "covering" | "revealing";
type Navigate = (href: string, label: string) => void;

const TransitionContext = createContext<Navigate | null>(null);

// Edge shapes in a 0..100 viewBox. Same commands in each pair so GSAP can tween `d`.
const TOP_CURVED = "M0,100 Q50,0 100,100 Z";
const TOP_FLAT = "M0,100 Q50,100 100,100 Z";
const BOTTOM_FLAT = "M0,0 Q50,0 100,0 Z";
const BOTTOM_CURVED = "M0,0 Q50,100 100,0 Z";
const HALF = 0.5;

const focusMain = () => {
  const main = document.querySelector("main");
  if (!main) return;
  if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
  main.focus({ preventScroll: true });
};

export const TransitionProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const phaseRef = useRef<Phase>("idle");
  const fromPath = useRef(pathname);
  const timeline = useRef<{ kill: () => void } | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const top = useRef<SVGPathElement>(null);
  const bottom = useRef<SVGPathElement>(null);

  const go = (next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const navigate = useCallback<Navigate>(
    (href, nextLabel) => {
      if (reduced) {
        router.push(href);
        return;
      }
      registerPlugins();
      fromPath.current = pathname;
      setLabel(nextLabel);
      go("covering");
      timeline.current?.kill();
      timeline.current = gsap
        .timeline({ onComplete: () => router.push(href) })
        .fromTo(panel.current, { yPercent: 100 }, { yPercent: 0, duration: HALF, ease: EASE })
        .fromTo(top.current, { attr: { d: TOP_CURVED } }, { attr: { d: TOP_FLAT }, duration: HALF, ease: EASE }, 0)
        .set(bottom.current, { attr: { d: BOTTOM_FLAT } });
    },
    [reduced, router, pathname],
  );

  // The new page has rendered: lift the curtain away, curving the trailing edge the other way.
  useEffect(() => {
    if (phaseRef.current !== "covering" || pathname === fromPath.current) return;
    go("revealing");
    focusMain();
    timeline.current?.kill();
    timeline.current = gsap
      .timeline({ onComplete: () => go("idle") })
      .to(panel.current, { yPercent: -100, duration: HALF, ease: EASE })
      .fromTo(bottom.current, { attr: { d: BOTTOM_FLAT } }, { attr: { d: BOTTOM_CURVED }, duration: HALF, ease: EASE }, 0);
  }, [pathname]);

  // Back/forward mid-transition must never leave the page covered.
  useEffect(() => {
    const clear = () => {
      if (phaseRef.current === "idle") return;
      timeline.current?.kill();
      gsap.set(panel.current, { yPercent: 100 });
      go("idle");
    };
    window.addEventListener("popstate", clear);
    return () => window.removeEventListener("popstate", clear);
  }, []);

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <div
        ref={panel}
        data-curtain
        data-state={phase}
        aria-hidden="true"
        className={`fixed inset-0 z-50 flex items-center justify-center bg-curtain text-bg ${
          phase === "idle" ? "invisible" : ""
        }`}
      >
        <svg className="absolute bottom-full left-0 h-[12vh] w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={top} d={TOP_CURVED} className="fill-curtain" />
        </svg>
        <p className="font-display text-4xl font-extrabold font-stretch-expanded sm:text-6xl">{label}</p>
        <svg className="absolute top-full left-0 h-[12vh] w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={bottom} d={BOTTOM_FLAT} className="fill-curtain" />
        </svg>
      </div>
    </TransitionContext.Provider>
  );
};

const isModified = (event: MouseEvent) =>
  event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

type TransitionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; label?: string };

/** A real <a href>; with JS it plays the curtain first. Anything unusual falls through to the browser. */
export const TransitionLink = ({ href, label, children, onClick, ...anchorProps }: TransitionLinkProps) => {
  const navigate = useContext(TransitionContext);
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!navigate || event.defaultPrevented || isModified(event)) return;
    if (anchorProps.target && anchorProps.target !== "_self") return;
    if (anchorProps.download !== undefined) return;

    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === pathname) {
      if (url.hash) return; // in-page anchor: let the browser jump
      event.preventDefault();
      return;
    }

    event.preventDefault();
    navigate(url.pathname + url.search + url.hash, label ?? (typeof children === "string" ? children : ""));
  };

  return (
    <a href={href} onClick={handleClick} {...anchorProps}>
      {children}
    </a>
  );
};
