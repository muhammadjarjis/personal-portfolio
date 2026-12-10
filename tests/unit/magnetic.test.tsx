import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let reduced = false;
let finePointer = true;
const { quickTo } = vi.hoisted(() => ({ quickTo: vi.fn(() => () => {}) }));

vi.mock("@/motion/useReducedMotion", () => ({ useReducedMotion: () => reduced }));
vi.mock("@/motion/gsap", () => ({ gsap: { quickTo }, registerPlugins: () => {} }));

import { Magnetic } from "@/motion/Magnetic";

beforeEach(() => {
  reduced = false;
  finePointer = true;
  quickTo.mockClear();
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

const renderMagnetic = () => {
  render(
    <Magnetic strength={0.3}>
      <a href="/about">About me</a>
    </Magnetic>,
  );
  fireEvent.pointerMove(screen.getByRole("link"), { clientX: 40, clientY: 10 });
};

describe("Magnetic", () => {
  it("follows the pointer on a fine pointer", () => {
    renderMagnetic();
    expect(quickTo).toHaveBeenCalled();
  });

  it("does nothing under reduced motion", () => {
    reduced = true;
    renderMagnetic();
    expect(quickTo).not.toHaveBeenCalled();
  });

  it("does nothing with a coarse pointer", () => {
    finePointer = false;
    renderMagnetic();
    expect(quickTo).not.toHaveBeenCalled();
  });

  it("keeps the child as is", () => {
    renderMagnetic();
    expect(screen.getByRole("link", { name: "About me" }).getAttribute("href")).toBe("/about");
  });
});
