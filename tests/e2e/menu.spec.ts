import { expect, test } from "@playwright/test";

test("menu opens, keeps focus in the header and panel, closes with Escape", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /menu/i });
  await toggle.click();
  const panel = page.locator("#site-menu");
  await expect(panel).toHaveAttribute("data-open", "true");
  await expect(page.getByRole("navigation", { name: "Menu" }).getByRole("link", { name: /Approach/ })).toBeVisible();
  expect(await page.evaluate(() => (document.getElementById("main") as HTMLElement).inert)).toBe(true);
  for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
  const inside = await page.evaluate(() => {
    const el = document.activeElement;
    return !!el && !!(el.closest("#site-menu") || el.closest("header"));
  });
  expect(inside).toBe(true);
  await page.keyboard.press("Escape");
  await expect(panel).toHaveAttribute("data-open", "false");
  await expect(panel).toBeHidden();
  expect(await page.evaluate(() => (document.getElementById("main") as HTMLElement).inert)).toBe(false);
});

test("a menu link navigates and closes the menu", async ({ page }) => {
  await page.goto("/");
  // Retry the toggle until hydration has wired it up (a click before that does nothing).
  await expect(async () => {
    await page.getByRole("button", { name: /menu/i }).click();
    await expect(page.locator("#site-menu")).toHaveAttribute("data-open", "true", { timeout: 1000 });
  }).toPass();
  await page.getByRole("navigation", { name: "Menu" }).getByRole("link", { name: /Studio/ }).click();
  await expect(page).toHaveURL(/\/studio$/);
  await expect(page.locator("#site-menu")).toHaveAttribute("data-open", "false");
});
