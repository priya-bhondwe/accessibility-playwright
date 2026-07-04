import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("No accessibility violations", async ({ page }) => {
  await page.goto("http://localhost:3000");

  const results = await new AxeBuilder({ page }).analyze();

  console.log("Violations:");
  console.log(JSON.stringify(results.violations, null, 2));

  expect(results.violations).toEqual([]);
});
