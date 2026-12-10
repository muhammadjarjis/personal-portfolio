"use client";

import { type FocusEvent, type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { gsap } from "./gsap";
import { useFinePointer } from "./useMediaQuery";
import { useReducedMotion } from "./useReducedMotion";

export type PreviewItem = { slug: string; title: string; illustration: string; accent: string };

type Mover = (value: number) => void;

const slugOf = (target: EventTarget | null) =>
  target instanceof Element ? target.closest<HTMLElement>("[data-slug]") : null;

/**
 * A card that follows the cursor over the rows in `children` and shows the hovered project.
 * Rows mark themselves with `data-slug`. Mouse and trackpad only; touch devices get no card.
 */
export const CursorPreview = ({ items, children }: { items: PreviewItem[]; children: ReactNode }) => {
  const finePointer = useFinePointer();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const moveX = useRef<Mover | null>(null);
  const moveY = useRef<Mover | null>(null);

  useEffect(() => {
    const node = card.current;
    if (!finePointer || !node) return;
    gsap.set(node, { xPercent: -50, yPercent: -50 });
    const follow = { duration: reduced ? 0 : 0.5, ease: "power3" };
    moveX.current = gsap.quickTo(node, "x", follow);
    moveY.current = gsap.quickTo(node, "y", follow);
  }, [finePointer, reduced]);

  if (!finePointer) return <>{children}</>;

  const show = (slug: string) => {
    setActive(slug);
    setVisible(true);
  };

  const onMouseOver = (event: MouseEvent) => {
    const row = slugOf(event.target);
    if (row?.dataset.slug) show(row.dataset.slug);
  };

  const onMouseMove = (event: MouseEvent) => {
    moveX.current?.(event.clientX);
    moveY.current?.(event.clientY);
  };

  // Keyboard focus behaves like hover, with the card anchored to the row's right edge.
  const onFocus = (event: FocusEvent) => {
    const row = slugOf(event.target);
    if (!row?.dataset.slug) return;
    const rect = row.getBoundingClientRect();
    const halfCard = (card.current?.offsetWidth ?? 0) / 2;
    moveX.current?.(rect.right - halfCard);
    moveY.current?.(rect.top + rect.height / 2);
    show(row.dataset.slug);
  };

  const onBlur = (event: FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setVisible(false);
  };

  const current = items.find((item) => item.slug === active);

  return (
    <div onMouseOver={onMouseOver} onMouseMove={onMouseMove} onMouseLeave={() => setVisible(false)} onFocus={onFocus} onBlur={onBlur}>
      {children}
      <div
        ref={card}
        data-cursor-preview
        data-slug={active ?? ""}
        data-visible={visible}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 aspect-[4/3] w-72 overflow-hidden rounded-2xl opacity-0 transition-[opacity,scale] duration-300 data-[visible=false]:scale-90 data-[visible=true]:opacity-100 motion-reduce:transition-none"
        style={{ backgroundColor: current?.accent }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, swaps per row */}
        {current && <img src={current.illustration} alt="" className="size-full object-contain p-6" />}
      </div>
    </div>
  );
};
