import { test, expect } from "@playwright/test";

test("Test 5: shows error when API call fails", async ({ page }) => {
  await page.route("**/api/dogs/random", async (route) => {
    await route.abort();
  });

  await page.goto("http://localhost:5173/");

  const errorElement = page.getByText(/error/i);

  await expect(errorElement).toBeVisible();
});