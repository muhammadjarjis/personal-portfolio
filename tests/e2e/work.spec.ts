import { expect, test } from "@playwright/test";

const projects = [
  { slug: "carbon-atlas", title: "CarbonAtlas" },
  { slug: "is-it-a-scam", title: "Is It a Scam?" },
  { slug: "fading-emerald", title: "Fading Emerald" },
  { slug: "living-earth", title: "Living Earth" },
  { slug: "chip-in", title: "Chip In" },
  { slug: "riuh", title: "Riuh" },
];

for (const { slug, title } of projects) {
  test(`/work/${slug} renders`, async ({ page }) => {
    const response = await page.goto(`/work/${slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  });
}

// A warm server answers 404. The first request right after `next start` can stream a 200 shell
// before notFound() runs (a soft 404), so assert what both cases share: not-found UI plus noindex.
test("/work/nope shows not found and is noindex", async ({ page }) => {
  await page.goto("/work/nope");
  await expect(page.getByText("Page not found")).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
  await expect(page.locator("article header")).toHaveCount(0);
});

test("CarbonAtlas has no live or GitHub link", async ({ page }) => {
  await page.goto("/work/carbon-atlas");
  const header = page.locator("article header");
  await expect(header.getByRole("link", { name: /live/i })).toHaveCount(0);
  await expect(header.getByRole("link", { name: /github/i })).toHaveCount(0);
});

test("Is It a Scam? shows Source private", async ({ page }) => {
  await page.goto("/work/is-it-a-scam");
  await expect(page.locator("article header").getByText("Source private")).toBeVisible();
  await expect(page.locator("article header").getByRole("link", { name: /github/i })).toHaveCount(0);
});

test("Living Earth links its public repo", async ({ page }) => {
  await page.goto("/work/living-earth");
  await expect(page.locator("article header").getByRole("link", { name: /github/i })).toHaveAttribute(
    "href",
    "https://github.com/muhammadjarjis/living-earth",
  );
});

test("next project link wraps around", async ({ page }) => {
  await page.goto("/work/riuh");
  await expect(page.getByRole("link", { name: /next project/i })).toHaveAttribute("href", "/work/carbon-atlas");
});
