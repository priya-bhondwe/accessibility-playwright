import { test, expect } from "@playwright/test";

test("Login page loads", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await expect(page.getByRole("heading")).toContainText("Login");
});
test("Email required", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.click('button[type="submit"]');

  await expect(page.getByText("Email is required")).toBeVisible();
});
test("Invalid email", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.fill("#email", "abc"); // Invalid email
  await page.fill("#password", "Admin@123");

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByText("Please enter a valid email")).toBeVisible();
});
test("Successful Login", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.fill("#email", "admin@test.com");

  await page.fill("#password", "Admin@123");

  await page.click('button[type="submit"]');

  await expect(page.getByText("Login Successful")).toBeVisible();
});
test("Invalid Login", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.fill("#email", "test@test.com");

  await page.fill("#password", "12345678");

  await page.click('button[type="submit"]');

  await expect(page.getByText("Invalid Email or Password")).toBeVisible();
});

test("Show Password", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.click("text=Show");

  await expect(page.locator("#password")).toHaveAttribute("type", "text");
});
test("Password required", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.fill("#email", "admin@test.com");

  await page.click('button[type="submit"]');

  await expect(page.getByText("Password is required")).toBeVisible();
});
test("Remember Me checkbox", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.check("#remember");

  await expect(page.locator("#remember")).toBeChecked();
});
test("Hide Password", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.click("text=Show");

  await page.click("text=Hide");

  await expect(page.locator("#password")).toHaveAttribute("type", "password");
});
