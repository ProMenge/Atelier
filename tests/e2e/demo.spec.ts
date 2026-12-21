import { expect, test } from "@playwright/test";

// Guest admin (/demo). It needs a database, so it only runs against a deployed site:
//   BASE_URL=https://corbel-ash.vercel.app npx playwright test tests/e2e/demo.spec.ts --project desktop
// .github/workflows/live.yml runs it every day. Nothing here can write: a guest has no session.
test.skip(!process.env.BASE_URL, "needs a deployed site with a database (set BASE_URL)");

test.describe("guest admin", () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name !== "desktop", "one viewport is enough here");
  });

  test("without the cookie, /admin goes to sign-in", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("link", { name: "Explore the admin as a guest" })).toBeVisible();
  });

  test("a guest sees the banner, sample messages and published projects", async ({ page }) => {
    await page.goto("/demo");
    await expect(page).toHaveURL(/\/admin$/);
    await expect(page.getByRole("note")).toContainText("nothing is saved");

    await page.goto("/admin/messages");
    const names = await page.locator("main h2").allTextContents();
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) expect(name).toContain("(sample)");

    await page.goto("/admin/projects");
    await expect(page.locator("tbody tr")).not.toHaveCount(0);
    await expect(page.getByText("Draft", { exact: true })).toHaveCount(0);
  });

  test("forms validate, then stop before saving", async ({ page }) => {
    await page.goto("/demo");
    await page.goto("/admin/projects");
    await page.locator("tbody a").first().click();
    await page.waitForURL(/\/admin\/projects\/[0-9a-f-]{36}$/);
    await page.waitForLoadState("networkidle");
    const title = page.locator("input[name=title]");
    const original = await title.inputValue();

    await title.fill("");
    await page.getByRole("button", { name: "Save project" }).click();
    await expect(page.getByText("Give the project a title.")).toBeVisible();

    await title.fill(`${original} (edited by the guest test)`);
    await page.getByRole("button", { name: "Save project" }).click();
    await expect(page).toHaveURL(/demo=saved/);
    await expect(page.getByRole("status").first()).toContainText("nothing was saved");

    await page.goto("/projects");
    await expect(page.getByText("(edited by the guest test)")).toHaveCount(0);
  });

  test("leaving the demo clears guest access", async ({ page }) => {
    await page.goto("/demo");
    await page.getByRole("button", { name: "Leave demo" }).click();
    await page.waitForURL((url) => url.pathname === "/");
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
  });
});
