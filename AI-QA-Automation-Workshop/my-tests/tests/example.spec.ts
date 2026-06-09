import { test, expect } from '@playwright/test';

test.describe('Example Demo Tests', () => {
  test('has title', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example/);
  });

  test('get started link', async ({ page }) => {
    await page.goto('https://example.com');
    await page.getByText('More information').click();
    await expect(page).toHaveTitle(/Example/);
  });
});