import { expect, test } from "@playwright/test";

const titles = ["Carbon ATLAS", "Cek Penipuan", "Fading Emerald", "Living Earth"];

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
    await expect(hero.getByText(/Bandung/)).toBeInViewport();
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
    for (const title of titles) await expect(page.getByRole("link", { name: title })).toBeVisible();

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
  for (const text of ["Jejak.in", "Sep 2022", "2,350+", "Telkom University"]) {
    await expect(experience.getByText(text, { exact: false }).first()).toBeVisible();
  }
});
