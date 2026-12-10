import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const push = vi.fn();
let reduced = false;

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

vi.mock("@/motion/useReducedMotion", () => ({ useReducedMotion: () => reduced }));

// Timelines finish on the next microtask, so the curtain-in "completes" right away.
vi.mock("@/motion/gsap", () => {
  const timeline = ({ onComplete }: { onComplete?: () => void } = {}) => {
    const tl = { to: () => tl, fromTo: () => tl, set: () => tl, kill: () => {} };
    queueMicrotask(() => onComplete?.());
    return tl;
  };
  return { EASE: "portfolio", registerPlugins: () => {}, gsap: { timeline, set: () => {} } };
});

import { TransitionLink, TransitionProvider } from "@/motion/Transition";

const curtain = () => document.querySelector("[data-curtain]")!;

const renderLink = (href = "/about") =>
  render(
    <TransitionProvider>
      <main>
        <TransitionLink href={href}>About</TransitionLink>
      </main>
    </TransitionProvider>,
  );

const flush = () => act(async () => {});

beforeEach(() => {
  push.mockReset();
  reduced = false;
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("TransitionLink", () => {
  it("renders a real anchor", () => {
    renderLink();
    expect(screen.getByRole("link", { name: "About" }).getAttribute("href")).toBe("/about");
  });

  it("plain click plays curtain then pushes", async () => {
    let stateAtPush: string | null = null;
    push.mockImplementation(() => (stateAtPush = curtain().getAttribute("data-state")));
    renderLink();

    fireEvent.click(screen.getByRole("link", { name: "About" }));
    expect(curtain().getAttribute("data-state")).toBe("covering");
    expect(curtain().textContent).toContain("About");
    await flush();

    expect(push).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledWith("/about");
    expect(stateAtPush).toBe("covering");
  });

  it("reduced motion pushes immediately", async () => {
    reduced = true;
    renderLink();

    fireEvent.click(screen.getByRole("link", { name: "About" }));
    expect(push).toHaveBeenCalledWith("/about");
    expect(curtain().getAttribute("data-state")).toBe("idle");
  });

  it.each([
    ["metaKey", { metaKey: true }],
    ["ctrlKey", { ctrlKey: true }],
    ["shiftKey", { shiftKey: true }],
    ["middle button", { button: 1 }],
  ])("modified click is not intercepted (%s)", async (_, init) => {
    renderLink();
    const link = screen.getByRole("link", { name: "About" });

    const event = new MouseEvent("click", { bubbles: true, cancelable: true, ...init });
    link.dispatchEvent(event);
    await flush();

    expect(push).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
    expect(curtain().getAttribute("data-state")).toBe("idle");
  });

  it("curtain clears on popstate", async () => {
    renderLink();
    fireEvent.click(screen.getByRole("link", { name: "About" }));
    expect(curtain().getAttribute("data-state")).toBe("covering");

    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(curtain().getAttribute("data-state")).toBe("idle");
  });

  it("same-route click does nothing", async () => {
    renderLink("/");
    fireEvent.click(screen.getByRole("link", { name: "About" }));
    await flush();

    expect(push).not.toHaveBeenCalled();
    expect(curtain().getAttribute("data-state")).toBe("idle");
  });

  it("external links navigate natively", async () => {
    renderLink("https://github.com/muhammadjarjis");
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    screen.getByRole("link", { name: "About" }).dispatchEvent(event);
    await flush();

    expect(push).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });
});
