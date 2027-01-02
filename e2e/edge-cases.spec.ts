import { test, expect } from "@playwright/test";

test("a failing default image is not requested in a loop", async ({ page }) => {
  let requests = 0;
  await page.route("**/sprites/pokemon/*.png", (route) => {
    requests += 1;
    return route.abort();
  });
  await page.goto("/?q=bulbasaur", { waitUntil: "commit" });

  // The tile's own image, then the default one.
  await expect.poll(() => requests, { timeout: 30_000 }).toBeGreaterThanOrEqual(2);
  await page.waitForTimeout(500);
  expect(requests).toBe(2);
});

test("back on a directly opened pokemon leads to the list", async ({ page }) => {
  await page.goto("/pokemon/bulbasaur");
  await page.getByRole("button", { name: "< back" }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByAltText("Bulbasaur - a pokemon")).toBeVisible({ timeout: 30_000 });
});

test("the page title is restored after going back to the list", async ({ page }) => {
  await page.goto("/?q=bulbasaur");
  await page.getByAltText("Bulbasaur - a pokemon").click({ timeout: 30_000 });
  await expect(page).toHaveTitle("Bulbasaur - Pokédex");

  await page.getByRole("button", { name: "< back" }).click();

  await expect(page).toHaveURL(/\/\?q=bulbasaur$/);
  await expect(page).toHaveTitle("Pokédex");
});

test("a page past the last one shows the last page", async ({ page }) => {
  await page.goto("/?page=999");

  await expect(page.getByRole("main").getByRole("link").first()).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole("textbox").first()).not.toHaveValue("999");
  await expect(page.getByRole("button", { name: "next >" })).toHaveCount(0);

  const lastPage = Number(await page.getByRole("textbox").first().inputValue());
  await page.getByRole("button", { name: "< prev" }).first().click();
  await expect(page).toHaveURL(new RegExp(`\\?page=${lastPage - 1}$`));
});

test("a search without results shows a message", async ({ page }) => {
  await page.goto("/?q=zzzz");
  await expect(page.getByText("no pokémon found")).toBeVisible({ timeout: 30_000 });

  await page.getByRole("searchbox").fill("pikachu");
  await expect(page.getByAltText("Pikachu - a pokemon")).toBeVisible();
  await expect(page.getByText("no pokémon found")).toHaveCount(0);
});

test("an unknown pokemon shows a message without a retry button", async ({ page }) => {
  await page.goto("/pokemon/missingno");

  await expect(page.getByText("not found")).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole("button", { name: /try again/ })).toHaveCount(0);
});

test("a failed request can be retried", async ({ page }) => {
  await page.route("**/api/v2/pokemon/bulbasaur", (route) => route.fulfill({ status: 500 }), {
    times: 1,
  });
  await page.goto("/pokemon/bulbasaur");

  await page.getByRole("button", { name: /try again/ }).click({ timeout: 30_000 });
  await expect(page.getByText(/Height:/)).toBeVisible({ timeout: 30_000 });
});
