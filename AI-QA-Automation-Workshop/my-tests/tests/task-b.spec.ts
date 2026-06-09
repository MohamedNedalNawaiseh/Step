import { test, expect } from '@playwright/test';

/**
 * Task B: Resilient DOM Element Selection
 * 
 * Demonstrates the difference between brittle selectors and resilient ones.
 */

test.describe('Form with Resilient Selectors', () => {
  test('should use resilient selectors instead of brittle CSS', async ({ page }) => {
    // Navigate to example.com
    await page.goto('https://example.com');
    
    // ✅ BEST: Use semantic locators
    // getByRole is the most resilient - based on accessibility attributes
    const moreInfoLink = page.getByRole('link', { name: /more information/i });
    
    // Click using resilient selector
    await moreInfoLink.click();
    
    // Verify navigation
    await expect(page).toHaveTitle(/example/i);
  });

  test('demonstrates brittle vs resilient selectors', async ({ page }) => {
    await page.goto('https://example.com');
    
    // ❌ BRITTLE: These break easily with UI changes
    // await page.locator('#content > div > ul > li:nth-child(2) > a');
    // await page.locator('.content a[href*="more"]');
    
    // ✅ RESILIENT: These survive UI refactoring
    await page.getByRole('link', { name: /more information/i }).click();
    
    await expect(page).toHaveTitle(/example/i);
  });
});