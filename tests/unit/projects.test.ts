// @vitest-environment node
import { describe, expect, it } from "vitest";
import { getProject, getProjects } from "@/content/projects";

describe("projects", () => {
  it("lists all case studies in home order", async () => {
    expect((await getProjects()).map((p) => p.slug)).toEqual([
      "carbon-atlas",
      "is-it-a-scam",
      "fading-emerald",
      "living-earth",
      "chip-in",
      "riuh",
    ]);
  });

  it("returns null for an unknown slug", async () => {
    expect(await getProject("nope")).toBeNull();
    expect(await getProject("../types")).toBeNull();
  });

  it("never links a private repo", async () => {
    for (const p of await getProjects()) {
      if (p.sourcePrivate) expect(p.repoUrl).toBeUndefined();
    }
  });

  it("has no live link for the employer product", async () => {
    expect((await getProject("carbon-atlas"))!.meta.liveUrl).toBeUndefined();
  });

  it("loads content for a known slug", async () => {
    const project = await getProject("living-earth");
    expect(project!.meta.repoUrl).toBe("https://github.com/muhammadjarjis/living-earth");
    expect(typeof project!.Content).toBe("function");
  });
});
