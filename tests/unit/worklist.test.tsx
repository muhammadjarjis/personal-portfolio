import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ProjectMeta } from "@/content/types";

let finePointer = true;

vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push: () => {} }) }));
vi.mock("@/motion/useReducedMotion", () => ({ useReducedMotion: () => false }));
vi.mock("@/motion/gsap", () => ({ gsap: { quickTo: () => () => {}, set: () => {} }, registerPlugins: () => {} }));

import { WorkList } from "@/components/WorkList";

const project = (slug: string, order: number): ProjectMeta => ({
  slug,
  title: slug.toUpperCase(),
  year: `20${20 + order}`,
  role: "Role",
  summary: "Summary",
  tags: ["One", "Two"],
  sourcePrivate: true,
  illustration: `/illustrations/${slug}.svg`,
  accent: "#123456",
  order,
  kind: "side",
});

const projects = [project("alpha", 1), project("beta", 2), project("gamma", 3), project("delta", 4)];

beforeEach(() => {
  finePointer = true;
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(hover: hover) and (pointer: fine)" ? finePointer : false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const thumbnails = Object.fromEntries(projects.map(({ slug }) => [slug, `<svg data-name="${slug}"><path d="M0 0h1"/></svg>`]));

describe("WorkList", () => {
  it("renders one link row per project, in order", () => {
    render(<WorkList projects={projects} thumbnails={thumbnails} />);
    const rows = screen.getAllByRole("link");
    expect(rows.map((row) => row.getAttribute("href"))).toEqual([
      "/work/alpha",
      "/work/beta",
      "/work/gamma",
      "/work/delta",
    ]);
    expect(within(rows[0]).getByText("ALPHA")).toBeTruthy();
    expect(within(rows[0]).getByText("One · Two")).toBeTruthy();
    expect(within(rows[0]).getByText("2021")).toBeTruthy();
  });

  it("shows each project's own thumbnail, hidden from assistive tech", () => {
    render(<WorkList projects={projects} thumbnails={thumbnails} />);
    screen.getAllByRole("link").forEach((row, index) => {
      const thumb = row.querySelector("[data-thumb]")!;
      expect(thumb.getAttribute("aria-hidden")).toBe("true");
      expect(thumb.querySelector("svg")!.getAttribute("data-name")).toBe(projects[index].slug);
    });
  });
});
