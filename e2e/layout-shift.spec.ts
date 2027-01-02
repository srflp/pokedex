import { test, expect, type Page } from "@playwright/test";

/** Sums the layout shifts so far, except those caused by user input. */
const layoutShift = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        new PerformanceObserver((list) => {
          const shifts = list.getEntries() as (PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          })[];
          resolve(shifts.reduce((sum, s) => (s.hadRecentInput ? sum : sum + s.value), 0));
        }).observe({ type: "layout-shift", buffered: true });
        // The observer is not called when there were no shifts.
        setTimeout(() => resolve(0), 500);
      }),
  );

const pages = [
  { name: "the list", path: "/", image: "Bulbasaur - a pokemon" },
  { name: "a pokemon", path: "/pokemon/bulbasaur", image: "bulbasaur" },
];

for (const { name, path, image } of pages) {
  test(`${name} does not move while loading`, async ({ page }) => {
    // Lets the loading state paint before the data arrives.
    await page.route("**/api/v2/**", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.continue();
    });
    await page.goto(path);
    await expect(page.getByAltText(image, { exact: true })).toBeVisible({ timeout: 30_000 });
    await page.evaluate(() => document.fonts.ready);

    expect(await layoutShift(page)).toBeLessThan(0.02);
  });
}
