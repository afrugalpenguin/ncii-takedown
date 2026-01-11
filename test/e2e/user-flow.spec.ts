import { test, expect } from '@playwright/test';

const testData = {
  name: 'Test User (DO NOT PROCESS)',
  email: 'test@example.com',
  url: 'https://example.com/fake-content-url-1',
  description: 'This is automated test data. Please ignore.',
};

test.describe('User Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
  });

  test('should display intro page with key elements', async ({ page }) => {
    await page.goto('/');

    // Check hero
    await expect(page.locator('h1')).toContainText('Take Back Control');

    // Check privacy assurance
    await expect(page.locator('text=Your privacy is absolute')).toBeVisible();

    // Check how it works section
    await expect(page.locator('h2:has-text("How it works")')).toBeVisible();
    await expect(page.locator('h3:has-text("Enter your details")')).toBeVisible();
    await expect(page.locator('h3:has-text("Select platforms")')).toBeVisible();
    await expect(page.locator('h3:has-text("Submit requests")')).toBeVisible();

    // Check CTA button
    await expect(page.locator('text=Get Started')).toBeVisible();

    // Check support resources
    await expect(page.locator('text=Support resources')).toBeVisible();
    await expect(page.locator('text=StopNCII.org')).toBeVisible();
  });

  test('should navigate from intro to details', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Get Started');
    await expect(page).toHaveURL(/\/details\/?/);
  });

  test('should fill details form and continue', async ({ page }) => {
    await page.goto('/details');

    // Fill form - using actual field IDs
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);

    // Continue button should be enabled
    const continueBtn = page.locator('button[type="submit"]');
    await expect(continueBtn).toBeEnabled();

    // Submit form
    await continueBtn.click();
    await expect(page).toHaveURL(/\/platforms\/?/);
  });

  test('should select platforms and continue', async ({ page }) => {
    // First fill details
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    // Now on platforms page
    await expect(page).toHaveURL(/\/platforms\/?/);
    await expect(page.locator('h1')).toContainText('Select Platforms');

    // Select a few platforms
    await page.click('text=Meta (Facebook/Instagram/Threads)');
    await page.click('text=Google (Search/Images/Drive)');

    // Check count
    await expect(page.locator('text=2 platforms selected')).toBeVisible();

    // Continue
    await page.click('button:has-text("Continue")');
    await expect(page).toHaveURL(/\/review\/?/);
  });

  test('should show review page with generated requests', async ({ page }) => {
    // Setup: fill details and select platforms
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    await page.click('text=Meta (Facebook/Instagram/Threads)');
    await page.click('button:has-text("Continue")');

    // Now on review page
    await expect(page).toHaveURL(/\/review\/?/);
    await expect(page.locator('h1')).toContainText('Review & Submit');

    // Check platform card is visible
    await expect(page.locator('text=Meta (Facebook/Instagram/Threads)')).toBeVisible();

    // Wait for content to load, then check the request preview
    // First platform should be expanded by default
    await page.waitForSelector('.font-mono', { timeout: 5000 });
    const requestContent = page.locator('.font-mono');
    await expect(requestContent).toContainText('non-consensual intimate imagery');
    await expect(requestContent).toContainText(testData.url);
  });

  test('should copy request text to clipboard', async ({ page, context }) => {
    // Grant clipboard permissions
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);

    // Setup
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    await page.click('text=Meta (Facebook/Instagram/Threads)');
    await page.click('button:has-text("Continue")');

    // Platform should be expanded by default (first one)
    // Click copy button
    await page.click('button:has-text("Copy text")');

    // Should show "Copied!" feedback
    await expect(page.locator('text=Copied!')).toBeVisible();

    // Verify clipboard content
    const clipboardContent = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardContent).toContain('non-consensual intimate imagery');
  });

  test('should mark platform as submitted', async ({ page }) => {
    // Setup
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    await page.click('text=Meta (Facebook/Instagram/Threads)');
    await page.click('button:has-text("Continue")');

    // Mark as submitted (first platform should be expanded)
    await page.click('button:has-text("Mark as submitted")');

    // Check progress shows 1 of 1
    await expect(page.locator('text=1 of 1 requests submitted')).toBeVisible();
  });

  test('should navigate to tracker and show status', async ({ page }) => {
    // Setup - go through full flow
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    await page.click('text=Meta (Facebook/Instagram/Threads)');
    await page.click('button:has-text("Continue")');

    await page.click('button:has-text("Mark as submitted")');
    await page.click('text=View Tracker');

    // Now on tracker
    await expect(page).toHaveURL(/\/tracker\/?/);
    await expect(page.locator('h1')).toContainText('Track Progress');

    // Check platform status is shown
    await expect(page.locator('text=Meta (Facebook/Instagram/Threads)')).toBeVisible();
    // Check for submitted status badge (amber colored badge with "Submitted" text)
    await expect(page.locator('.bg-amber-50:has-text("Submitted")')).toBeVisible();
  });

  test('should persist data across page reloads', async ({ page }) => {
    // Fill details
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    // Reload and go back to details
    await page.goto('/details');

    // Data should still be there
    await expect(page.locator('#name')).toHaveValue(testData.name);
    await expect(page.locator('#email')).toHaveValue(testData.email);
  });

  test('should clear all data from tracker', async ({ page }) => {
    // Setup
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    await page.click('text=Meta (Facebook/Instagram/Threads)');
    await page.click('button:has-text("Continue")');
    await page.click('a:has-text("Continue to Tracker")');

    // Clear data
    await page.click('text=Clear all data');

    // Should redirect to home
    await expect(page).toHaveURL(/\/\??/);
  });

  test('should use select all and clear all on platforms page', async ({ page }) => {
    // Setup
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    // Select all
    await page.click('text=Select all');
    await expect(page.locator('text=18 platforms selected')).toBeVisible();

    // Clear all
    await page.click('text=Clear all');
    await expect(page.locator('text=0 platforms selected')).toBeVisible();
  });
});

test.describe('Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
  });

  // Skipped: Navigation guards not yet implemented
  test.skip('should require details before platforms', async ({ page }) => {
    // Try to go directly to platforms without details
    await page.goto('/platforms');

    // Should redirect to details
    await expect(page).toHaveURL(/\/details\/?/);
  });

  // Skipped: Navigation guards not yet implemented
  test.skip('should require platform selection before review', async ({ page }) => {
    // Fill details first
    await page.goto('/details');
    await page.fill('#name', testData.name);
    await page.fill('#email', testData.email);
    await page.fill('input[type="url"]', testData.url);
    await page.click('button[type="submit"]');

    // Go to platforms but don't select any, try to go to review
    await page.goto('/review');

    // Should redirect to platforms
    await expect(page).toHaveURL(/\/platforms\/?/);
  });

  test('continue button should be disabled until required fields filled', async ({ page }) => {
    await page.goto('/details');

    // Button should be disabled initially
    const continueBtn = page.locator('button[type="submit"]');
    await expect(continueBtn).toBeDisabled();

    // Fill name only
    await page.fill('#name', testData.name);
    await expect(continueBtn).toBeDisabled();

    // Fill email
    await page.fill('#email', testData.email);
    await expect(continueBtn).toBeDisabled();

    // Fill URL - now should be enabled
    await page.fill('input[type="url"]', testData.url);
    await expect(continueBtn).toBeEnabled();
  });
});

test.describe('Accessibility', () => {
  test('should be keyboard navigable', async ({ page }) => {
    await page.goto('/');

    // Tab through the page
    await page.keyboard.press('Tab');

    // Should be able to activate focused element
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });

  test('should have proper heading structure', async ({ page }) => {
    await page.goto('/');

    // Should have exactly one h1
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    // h1 should be the main title
    await expect(page.locator('h1')).toContainText('Take Back Control');
  });

  test('form fields should have labels', async ({ page }) => {
    await page.goto('/details');

    // Check name field has label
    await expect(page.locator('label[for="name"]')).toBeVisible();

    // Check email field has label
    await expect(page.locator('label[for="email"]')).toBeVisible();
  });
});
