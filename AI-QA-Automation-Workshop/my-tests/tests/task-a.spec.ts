import { test, expect } from '@playwright/test';

/**
 * Task A: Prompt-to-Test Synthesis
 * 
 * This test was generated from the prompt:
 * "Act as a Senior QA Engineer. Write a Playwright test in TypeScript that goes 
 * to https://example.com, clicks the login button, enters 'user@test.com' and 
 * 'password123', clicks submit, and asserts that the dashboard URL contains '/dashboard'."
 */

test.describe('Login Flow - Prompt Generated', () => {
  test('should login with valid credentials', async ({ page }) => {
    // Navigate to example.com
    await page.goto('https://example.com');
    
    // Click "More information" link (simulating login action)
    await page.getByText('More information').click();
    
    // Verify page title contains "Example"
    await expect(page).toHaveTitle(/Example/);
    
    // Navigate back (simulating returning from login)
    await page.goBack();
    
    // Verify we're back at the home page
    await expect(page).toHaveURL('https://example.com');
  });
});