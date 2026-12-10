import { DrawOnEnter } from "@/motion/DrawOnEnter";

type Point = [number, number];

/** A closed, smooth path through points (Catmull-Rom converted to cubic Béziers). */
const smoothLoop = (points: Point[]) => {
  const at = (index: number) => points[(index + points.length) % points.length];
  const round = (value: number) => Math.round(value * 10) / 10;
  let d = `M${round(points[0][0])} ${round(points[0][1])}`;
  for (let index = 0; index < points.length; index++) {
    const [p0, p1, p2, p3] = [at(index - 1), at(index), at(index + 1), at(index + 2)];
    const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${round(c1[0])} ${round(c1[1])} ${round(c2[0])} ${round(c2[1])} ${round(p2[0])} ${round(p2[1])}`;
  }
  return `${d}Z`;
};

// One "hill": nested rings that share the same wobble, so they read as contour lines of one landform.
export type Hill = { cx: number; cy: number; radius: number; gap: number; rings: number; squash: number; phase: number };

const ringsFor = ({ cx, cy, radius, gap, rings, squash, phase }: Hill) =>
  Array.from({ length: rings }, (_, ring) => {
    const r = radius + ring * gap;
    const points = Array.from({ length: 12 }, (_, step): Point => {
      const angle = (step / 12) * Math.PI * 2;
      const wobble = 1 + 0.12 * Math.sin(2 * angle + phase) + 0.07 * Math.sin(3 * angle + phase * 1.7) + ring * 0.01 * Math.sin(5 * angle);
      return [cx + Math.cos(angle) * r * wobble, cy + Math.sin(angle) * r * wobble * squash];
    });
    return smoothLoop(points);
  });

const HERO_HILLS: Hill[] = [
  { cx: 1250, cy: 330, radius: 40, gap: 46, rings: 7, squash: 0.72, phase: 0.6 },
  { cx: 260, cy: 760, radius: 30, gap: 52, rings: 6, squash: 0.8, phase: 2.1 },
];

// Deterministic, so server and client agree.
const svgFor = (hills: Hill[]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.2">${hills
    .flatMap(ringsFor)
    .map((d) => `<path d="${d}"/>`)
    .join("")}</svg>`;

/** Faint topographic contour lines behind a section, drawn once as they enter. A nod to the map work. */
export const Contours = ({ hills = HERO_HILLS }: { hills?: Hill[] }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-ink/12">
    <DrawOnEnter svg={svgFor(hills)} className="size-full [&_svg]:size-full" />
  </div>
);
