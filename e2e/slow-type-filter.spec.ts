import { test, expect, type Page } from "@playwright/test";

/** Opens the list and selects Fire, whose names load only after calling the returned function. */
const selectFireOnSlowNetwork = async (page: Page, path: string) => {
  const { promise: released, resolve: release } = Promise.withResolvers<void>();
  await page.route("**/api/v2/type/fire", async (route) => {
    await released;
    await route.continue();
  });
  await page.goto(path);
  await expect(page.getByRole("main").getByRole("link").first()).toBeVisible({ timeout: 30_000 });
  await page.getByRole("button", { name: "Fire", exact: true }).click();
  return release;
};

test("the old list can't be used while a type loads", async ({ page }) => {
  const release = await selectFireOnSlowNetwork(page, "/?page=5");

  // The URL changes at once, so that going back keeps the filter.
  await expect(page).toHaveURL(/\/\?types=fire$/);
  await expect(page.getByRole("main").getByAltText("Loading...")).toBeVisible();
  await expect(page.getByRole("main").getByRole("link")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "next >" })).toHaveCount(0);

  release();
  await expect(page.getByAltText("Charmander - a pokemon")).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole("textbox").first()).toHaveValue("1");
});

test("search keeps every keystroke while a type loads", async ({ page }) => {
  const release = await selectFireOnSlowNetwork(page, "/");

  const search = page.getByRole("searchbox");
  // The router gives up after 100 navigations in a row if they have to wait for data.
  await search.pressSequentially("x".repeat(120));
  await search.fill("char");

  await expect(search).toHaveValue("char");
  await expect(page).toHaveURL(/\/\?types=fire&q=char$/);

  release();
  await expect(page.getByAltText("Charmander - a pokemon")).toBeVisible({ timeout: 30_000 });
});
