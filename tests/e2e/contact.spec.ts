import { expect, test } from "@playwright/test";

test("invalid enquiry keeps what was typed and focuses the first problem", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" }); // focus handling needs the hydrated form
  await page.getByLabel("Your name").fill("Ana");
  await page.getByLabel("Email").fill("not-an-email");
  await page.getByLabel("About the site and the brief").fill("short");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByLabel("Email")).toBeFocused();
  await expect(page.getByLabel("Your name")).toHaveValue("Ana");
  await expect(page.getByLabel("About the site and the brief")).toHaveValue("short");
});

test("a valid enquiry gets an answer in the status line", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" }); // focus handling needs the hydrated form
  await page.getByLabel("Your name").fill("Ana Sousa");
  await page.getByLabel("Email").fill("ana@example.com");
  await page.getByLabel("About the site and the brief").fill("A small house on a slope near Sintra, for a family of four.");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  // Without Turnstile keys a production build refuses the message; with test keys it is accepted.
  await expect(page.getByRole("status")).toHaveText(/Thank you|not a bot/);
});
