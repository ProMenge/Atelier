import { expect, test } from "@playwright/test";

const routes = ["/", "/projects", "/projects/casa-talude", "/journal", "/journal/models-before-renders", "/studio", "/contact"];

test.describe("public pages", () => {
  for (const route of routes) {
    test(`${route} renders with images, no errors and no sideways scroll`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      await page.goto(route, { waitUntil: "networkidle" });
      await expect(page.getByText("Concept project.", { exact: false }).first()).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);
      const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.loading !== "lazy" && i.complete && i.naturalWidth === 0).length);
      expect(broken).toBe(0);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }

  test("public pages send a CSP without a nonce; sign-in gets a nonce", async ({ request }) => {
    const home = await request.get("/");
    expect(home.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
    const login = await request.get("/login");
    expect(login.headers()["content-security-policy"]).toMatch(/'nonce-[^']+' 'strict-dynamic'/);
  });

  test("project filters narrow the list", async ({ page }) => {
    await page.goto("/projects?type=house");
    await expect(page.getByRole("link", { name: /Houses/ })).toHaveAttribute("aria-current", "true");
    await expect(page.getByRole("link", { name: /Casa Talude/ }).first()).toBeVisible();
  });

  test("unknown pages show the 404", async ({ page }) => {
    const res = await page.goto("/projects/does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Nothing was built here." })).toBeVisible();
  });
});

test.describe("admin gate", () => {
  test("/admin sends visitors to sign-in", async ({ page }) => {
    await page.goto("/admin/projects");
    await expect(page).toHaveURL(/\/login\?next=%2Fadmin%2Fprojects/);
    await expect(page.getByRole("heading", { name: "Studio sign-in." })).toBeVisible();
  });
});
