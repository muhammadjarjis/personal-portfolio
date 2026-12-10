import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("reduced motion: no curtain on navigation", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    const w = window as unknown as { sawCovering: boolean };
    w.sawCovering = false;
    const curtain = document.querySelector("[data-curtain]");
    new MutationObserver(() => {
      if (curtain?.getAttribute("data-state") === "covering") w.sawCovering = true;
    }).observe(curtain!, { attributes: true });
  });
  await page.locator("header").getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  expect(await page.evaluate(() => (window as unknown as { sawCovering: boolean }).sawCovering)).toBe(false);
});

// GSAP writes inline transforms rather than Web Animations, so check that the track never moves.
test("reduced motion: marquee stays still", async ({ page }) => {
  await page.goto("/");
  const track = page.locator("[data-marquee-track]");
  const before = await track.evaluate((el) => getComputedStyle(el).transform);
  await page.waitForTimeout(800);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(400);
  expect(await track.evaluate((el) => getComputedStyle(el).transform)).toBe(before);
  expect(await track.evaluate((el) => el.getAnimations().length)).toBe(0);
});
