import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useReducedMotion } from "@/motion/useReducedMotion";

const mockMatchMedia = (initial: boolean) => {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const mql = {
    matches: initial,
    media: "(prefers-reduced-motion: reduce)",
    addEventListener: (_: string, cb: (event: MediaQueryListEvent) => void) => listeners.add(cb),
    removeEventListener: (_: string, cb: (event: MediaQueryListEvent) => void) => listeners.delete(cb),
  };
  vi.stubGlobal("matchMedia", (query: string) => {
    expect(query).toBe("(prefers-reduced-motion: reduce)");
    return mql;
  });
  return (matches: boolean) => {
    mql.matches = matches;
    listeners.forEach((cb) => cb({ matches } as MediaQueryListEvent));
  };
};

afterEach(() => vi.unstubAllGlobals());

describe("useReducedMotion", () => {
  it("follows the media query and its changes", () => {
    const change = mockMatchMedia(true);
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);

    act(() => change(false));
    expect(result.current).toBe(false);
  });
});
