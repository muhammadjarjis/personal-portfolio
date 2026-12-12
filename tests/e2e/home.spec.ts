import { expect, test } from "@playwright/test";

const titles = ["CarbonAtlas", "Is It a Scam?", "Fading Emerald", "Living Earth"];

for (const viewport of [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
]) {
  test(`first screen at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const hero = page.locator("#hero");

    await expect(page.getByRole("heading", { level: 1, name: "Muhammad Jarjis" })).toBeInViewport();
    await expect(hero.getByText("Frontend Engineer")).toBeInViewport();
    await expect(hero.getByText(/Jakarta/)).toBeInViewport();
    await expect(hero.locator('a[href="/cv.pdf"]')).toBeInViewport();
    await expect(hero.locator('a[href^="mailto:"]')).toBeInViewport();
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("home readable without JS", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "Muhammad Jarjis" })).toBeVisible();
    await expect(page.locator("#hero").getByText("Frontend Engineer")).toBeVisible();
    for (const title of titles) await expect(page.locator("#work").getByRole("link", { name: title })).toBeVisible();

    const footer = page.locator("footer#contact");
    await expect(footer.locator('a[href^="mailto:"]')).toBeVisible();
    await expect(footer.getByRole("link", { name: "LinkedIn" })).toBeVisible();
    await expect(footer.getByRole("link", { name: "GitHub" })).toBeVisible();

    // Plain anchor navigation; /about itself is built in Task 12.
    await page.locator("header").getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
  });
});

test("skip link", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText("Skip to content");
});

test("experience strip", async ({ page }) => {
  await page.goto("/");
  const experience = page.locator("#experience");
  for (const text of ["Jejakin", "Sep 2022", "2,350+", "Telkom University"]) {
    await expect(experience.getByText(text, { exact: false }).first()).toBeVisible();
  }
});

test("about page lists CV skill groups and links the CV", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  for (const group of ["Frontend", "State & Data", "Security", "Enterprise", "Data Viz & 3D", "AI", "Design & UX", "Testing & Tools"]) {
    await expect(page.locator("#skills").getByRole("term").filter({ hasText: new RegExp(`^${group.replace(/[&]/g, "\\&")}$`) })).toBeVisible();
  }
  await expect(page.locator("main").locator('a[href="/cv.pdf"]')).toBeVisible();
});

test("sitemap lists every case study", async ({ request }) => {
  const body = await (await request.get("/sitemap.xml")).text();
  for (const slug of ["carbon-atlas", "is-it-a-scam", "fading-emerald", "living-earth", "chip-in", "riuh"]) expect(body).toContain(`/work/${slug}`);
  expect(body).toContain("/about");
});

test("icon and OG image are served", async ({ page, request }) => {
  await page.goto("/");
  const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
  expect(og).toBeTruthy();
  const res = await request.get(new URL(og!).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
  const icon = await page.locator('link[rel="icon"][type="image/svg+xml"]').getAttribute("href");
  expect((await request.get(icon!)).status()).toBe(200);
});

test("every illustration loads as an image", async ({ page }) => {
  for (const path of ["/", "/about"]) {
    await page.goto(path);
    const broken = await page.locator("img").evaluateAll((images) =>
      images.filter((img) => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth === 0).map((img) => img.getAttribute("src")),
    );
    expect(broken, path).toEqual([]);
  }
});

test("hero shows a card for every case study", async ({ page, viewport }) => {
  test.skip((viewport?.width ?? 0) < 768, "hero cards are hidden below md");
  await page.goto("/");
  const cards = page.getByRole("list", { name: "Projects" }).getByRole("link");
  await expect(cards).toHaveCount(6);
  await expect(cards.filter({ hasText: "Chip In" })).toHaveAttribute("href", "/work/chip-in");
  await expect(cards.filter({ hasText: "Riuh" })).toHaveAttribute("href", "/work/riuh");
});
