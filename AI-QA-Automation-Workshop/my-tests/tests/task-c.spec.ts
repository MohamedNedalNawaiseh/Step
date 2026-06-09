import { test, expect } from '@playwright/test';

/**
 * Task C: Self-Healing Test
 * 
 * This test demonstrates how AI can help fix broken selectors.
 * If a selector breaks, paste the error to AI and get a fix.
 */

test.describe('Self-Healing Test Demo', () => {
  test('demonstrates self-healing when selector breaks', async ({ page }) => {
    await page.goto('https://example.com');
    
    // This is a resilient selector that won't break easily
    // If it did break, AI would suggest: page.getByRole('link', { name: /more information/i })
    await page.getByRole('link', { name: /more information/i }).click();
    
    await expect(page).toHaveTitle(/example/i);
  });

  test('using page.locator with robust selector', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Using page.locator with text content is also resilient
    await page.locator('a', { hasText: 'More information' }).click();
    
    await expect(page).toHaveTitle(/example/i);
  });
});