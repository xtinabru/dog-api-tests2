import { test, expect } from "@playwright/test";

test("Test 4: dog image is retrieved when button is clicked", async ({ page }) => {
  await page.goto("http://localhost:5173/");

  const img = page.locator("img").first();

  await page.waitForResponse((resp) =>
    resp.url().includes("/api/dogs/random") && resp.status() === 200
  );

  const firstSrc = await img.getAttribute("src");

  const button = page.getByRole("button");

  const [response] = await Promise.all([
    page.waitForResponse((resp) =>
      resp.url().includes("/api/dogs/random") && resp.status() === 200
    ),
    button.click(),
  ]);

  expect(response.ok()).toBeTruthy();

  const secondSrc = await img.getAttribute("src");

  expect(secondSrc).toBeTruthy();
  expect(secondSrc?.startsWith("https://")).toBe(true);

  expect(secondSrc).not.toBe(firstSrc);
});