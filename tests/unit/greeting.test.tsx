import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let reduced = false;
vi.mock("@/motion/useReducedMotion", () => ({ useReducedMotion: () => reduced }));

import { Greeting } from "@/motion/Greeting";

const word = () => document.querySelector("[data-greeting]")!.textContent;

beforeEach(() => {
  vi.useFakeTimers();
  sessionStorage.clear();
  reduced = false;
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Greeting", () => {
  it("cycles once, ends on Hello and remembers the session", () => {
    render(<Greeting />);
    act(() => vi.advanceTimersByTime(180));
    expect(word()).toBe("Halo");

    act(() => vi.advanceTimersByTime(5000));
    expect(word()).toBe("Hello");
    expect(sessionStorage.getItem("greeted")).toBe("1");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("shows only Hello when already greeted this session", () => {
    sessionStorage.setItem("greeted", "1");
    render(<Greeting />);
    expect(word()).toBe("Hello");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("shows only Hello under reduced motion", () => {
    reduced = true;
    render(<Greeting />);
    expect(word()).toBe("Hello");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("always exposes Hello to screen readers", () => {
    render(<Greeting />);
    expect(document.querySelector(".sr-only")!.textContent).toBe("Hello");
    expect(document.querySelector("[data-greeting]")!.getAttribute("aria-hidden")).toBe("true");
  });
});
