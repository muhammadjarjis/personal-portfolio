import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LiveEmbed } from "@/components/LiveEmbed";

const props = {
  src: "https://living-earth-beige.vercel.app",
  title: "Living Earth live demo",
  poster: "/work/living-earth.jpg",
};

afterEach(cleanup);

const newTabLink = () => screen.getByRole("link", { name: /open in new tab/i });

describe("LiveEmbed", () => {
  it("shows the poster and no iframe before the click", () => {
    render(<LiveEmbed {...props} />);
    expect(document.querySelector("iframe")).toBeNull();
    expect(screen.getByRole("img", { name: `Screenshot of ${props.title}` })).toBeTruthy();
  });

  it("'Try it live' is a real link to the demo, for no-JS", () => {
    render(<LiveEmbed {...props} />);
    expect(screen.getByRole("link", { name: "Try it live" }).getAttribute("href")).toBe(props.src);
  });

  it("loads the iframe after 'Try it live'", () => {
    render(<LiveEmbed {...props} />);
    fireEvent.click(screen.getByRole("link", { name: "Try it live" }));
    const iframe = document.querySelector("iframe")!;
    expect(iframe.getAttribute("src")).toBe(props.src);
    expect(iframe.getAttribute("title")).toBe(props.title);
    expect(iframe.getAttribute("loading")).toBe("lazy");
  });

  it("live embed keeps external link after load", () => {
    render(<LiveEmbed {...props} />);
    for (const link of [newTabLink()]) {
      expect(link.getAttribute("href")).toBe(props.src);
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
    }

    fireEvent.click(screen.getByRole("link", { name: "Try it live" }));
    expect(newTabLink().getAttribute("href")).toBe(props.src);
    expect(newTabLink().getAttribute("target")).toBe("_blank");
  });
});
