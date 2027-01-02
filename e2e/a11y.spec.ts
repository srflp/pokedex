import AxeBuilder from "@axe-core/playwright";
import { test, expect, type Page } from "@playwright/test";
import { POKEMON_TYPES } from "../src/common/pokemonTypes";

// Automated accessibility checks with axe-core, the engine behind Lighthouse's accessibility
// score. They find only some of the possible problems.

/** WCAG 2.2 A and AA rules, plus axe's best practices (as Lighthouse uses). */
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

/** Returns axe's violations as readable lines, so a failing test shows the rule and elements. */
const findViolations = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .options({ resultTypes: ["violations"] })
    .withTags(TAGS)
    // Runs axe in the page alone, which is faster and enough for a page without iframes.
    .setLegacyMode()
    .analyze();
  return violations.map(
    ({ id, impact, help, nodes }) =>
      `${id} (${impact}): ${help}\n${nodes.map((n) => `    ${n.target.join(" ")}`).join("\n")}`,
  );
};

const bulbasaur = (page: Page) => page.getByAltText("Bulbasaur - a pokemon");
const fireFilter = (page: Page) => page.getByRole("button", { name: "Fire", exact: true });

const pages = [
  { name: "the list", path: "/", content: [bulbasaur, fireFilter] },
  {
    name: "the list with every type selected",
    path: `/?types=${POKEMON_TYPES.join("&types=")}`,
    content: [bulbasaur, fireFilter],
  },
  {
    name: "a search without results",
    path: "/?q=zzzz",
    content: [(page: Page) => page.getByText("no pokémon found"), fireFilter],
  },
  {
    name: "a pokemon",
    path: "/pokemon/bulbasaur",
    content: [(page: Page) => page.getByText(/Height:/)],
  },
  {
    name: "an unknown pokemon",
    path: "/pokemon/missingno",
    content: [(page: Page) => page.getByText("not found")],
  },
  {
    name: "an unknown page",
    path: "/this/does/not/exist",
    content: [(page: Page) => page.getByText("Not Found")],
  },
];

for (const { name, path, content } of pages) {
  test(`${name} has no axe violations`, async ({ page }) => {
    await page.goto(path);
    await Promise.all(
      content.map((locate) => expect(locate(page)).toBeVisible({ timeout: 30_000 })),
    );
    expect(await findViolations(page)).toEqual([]);
  });
}

test("type filters tell if they are selected", async ({ page }) => {
  await page.goto("/");
  const all = page.getByRole("button", { name: "All", exact: true });
  await expect(all).toHaveAttribute("aria-pressed", "true", { timeout: 30_000 });
  await expect(fireFilter(page)).toHaveAttribute("aria-pressed", "false");

  await fireFilter(page).click();

  await expect(fireFilter(page)).toHaveAttribute("aria-pressed", "true");
  await expect(all).toHaveAttribute("aria-pressed", "false");
});

test("keyboard focus is visible", async ({ page }) => {
  await page.goto("/");
  await expect(fireFilter(page)).toBeVisible({ timeout: 30_000 });
  await expect(bulbasaur(page)).toBeVisible({ timeout: 30_000 });

  const controls = [
    page.getByRole("button", { name: "All", exact: true }),
    page.getByRole("searchbox", { name: "search" }),
    page.getByRole("textbox").first(),
    page.getByRole("button", { name: "next >" }).first(),
    page.getByRole("link", { name: "Bulbasaur" }),
  ];
  // Focus counts as coming from the keyboard once a key was pressed.
  await page.keyboard.press("Tab");
  for (const control of controls) {
    await control.focus();
    await expect(control).toHaveCSS("outline-style", "solid");
  }
});
