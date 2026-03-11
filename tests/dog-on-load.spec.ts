import { test, expect } from "@playwright/test";

test("Test 3: dog image is retrieved on page load", async ({ page }) => {
  await page.goto("http://localhost:5173/");

  await page.waitForResponse((resp) => {
    return resp.url().includes("/api/dogs/random") && resp.status() === 200;
  });

  const img = page.locator("img").first();

  await expect(img).toHaveAttribute("src", /^https:\/\//);
});


