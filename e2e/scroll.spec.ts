import { test, expect } from "@playwright/test";

for (const path of ["/", "/?types=fire&types=water"]) {
  test(`going back to ${path} restores the scroll position`, async ({ page }) => {
    await page.goto(path);

    const tile = page.getByRole("main").getByRole("link").nth(30);
    await expect(tile).toBeVisible({ timeout: 30_000 });
    await tile.scrollIntoViewIfNeeded();
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(0);

    await tile.click();
    await expect(page.getByText(/Height:/)).toBeVisible({ timeout: 30_000 });
    await page.getByRole("button", { name: "< back" }).click();

    await expect(tile).toBeVisible();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scrollY);
  });
}
