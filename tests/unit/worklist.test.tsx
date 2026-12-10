import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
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

const preview = () => document.querySelector("[data-cursor-preview]");

describe("WorkList", () => {
  it("renders one link row per project, in order", () => {
    render(<WorkList projects={projects} />);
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

  it("coarse pointer renders thumbnails and no preview", () => {
    finePointer = false;
    render(<WorkList projects={projects} />);
    for (const row of screen.getAllByRole("link")) expect(row.querySelector("img")).toBeTruthy();
    expect(preview()).toBeNull();
  });

  it("hovering a row shows its preview; leaving the list hides it", () => {
    render(<WorkList projects={projects} />);
    expect(preview()!.getAttribute("data-visible")).toBe("false");

    fireEvent.mouseOver(screen.getAllByRole("link")[2]);
    expect(preview()!.getAttribute("data-slug")).toBe("gamma");
    expect(preview()!.getAttribute("data-visible")).toBe("true");

    fireEvent.mouseLeave(screen.getByRole("list"));
    expect(preview()!.getAttribute("data-visible")).toBe("false");
  });

  it("keyboard focus on a row shows its preview", () => {
    render(<WorkList projects={projects} />);
    fireEvent.focus(screen.getAllByRole("link")[1]);
    expect(preview()!.getAttribute("data-slug")).toBe("beta");
    expect(preview()!.getAttribute("data-visible")).toBe("true");
  });

  it("keeps the preview out of the accessibility tree", () => {
    render(<WorkList projects={projects} />);
    expect(preview()!.getAttribute("aria-hidden")).toBe("true");
  });
});
