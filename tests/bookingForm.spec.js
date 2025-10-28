// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Booking Form Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should validate required fields before proceeding to the next step", async ({
    page,
  }) => {
    // Start at step 1
    await expect(page.locator("[data-testid='user-info-step']")).toBeVisible();

    // Click Next without filling required fields
    await page.click("[data-testid='next-button']");

    // Expect to still be on step 1
    await expect(page.locator("[data-testid='user-info-step']")).toBeVisible();

    // Fill required fields
    await page.fill("[data-testid='gpName-input']", "John Doe");
    await page.fill("[data-testid='email-input']", "example@gmail.com");
    await page.fill("[data-testid='telephone-input']", "1234567890");

    // Click Next again
    await page.click("[data-testid='next-button']");

    // Expect to be on step 2
    await expect(
      page.locator("[data-testid='format-selection-step']")
    ).toBeVisible();
  });

  test("should navigate through the form steps correctly", async ({ page }) => {
    // Start at step 1
    await expect(page.locator("[data-testid='user-info-step']")).toBeVisible();

    // Fill required fields
    await page.fill("[data-testid='gpName-input']", "John Doe");
    await page.fill("[data-testid='email-input']", "example@gmail.com");
    await page.fill("[data-testid='telephone-input']", "1234567890");

    // Click Next to go to step 2
    await page.click("[data-testid='next-button']");
    await expect(
      page.locator("[data-testid='format-selection-step']")
    ).toBeVisible();

    // Click Previous to go back to step 1
    await page.click("[data-testid='previous-button']");
    await expect(page.locator("[data-testid='user-info-step']")).toBeVisible();
  });

  test("should display progress bar correctly", async ({ page }) => {
    // Start at step 1
    const progressBar = page.locator('[data-testid="progress-bar"] div');
    await expect(progressBar).toHaveAttribute("style", "width: 33.3333%;");

    // Fill required fields
    await page.fill("[data-testid='gpName-input']", "John Doe");
    await page.fill("[data-testid='email-input']", "example@gmail.com");
    await page.fill("[data-testid='telephone-input']", "1234567890");

    // Click Next to go to step 2
    await page.click("[data-testid='next-button']");
    await expect(progressBar).toHaveAttribute("style", "width: 66.6667%;");
  });

  test("should display submission confirmation on final step", async ({
    page,
  }) => {
    // Fill required fields
    await page.fill("[data-testid='gpName-input']", "John Doe");
    await page.fill("[data-testid='email-input']", "example@gmail.com");
    await page.fill("[data-testid='telephone-input']", "1234567890");

    // Navigate to step 2
    await page.click("[data-testid='next-button']");

    // Fill required fields in step 2
    await page.click("[data-testid='radio-option-video']");

    // Submit form
    await page.click("[data-testid='next-button']");

    // Expect confirmation message
    await expect(
      page.locator("[data-testid='submit-confirmation-step']")
    ).toBeVisible();
  });
});
