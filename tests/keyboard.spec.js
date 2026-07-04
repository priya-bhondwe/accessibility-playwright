import { test, expect } from "@playwright/test";
test("Keyboard navigation", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.locator("#email").focus();
  await expect(page.locator("#email")).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(page.locator("#password")).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: /show/i })).toBeFocused();
});
