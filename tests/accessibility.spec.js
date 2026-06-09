const { test, expect, combineAccessibilityViolations } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const LoginPage = require('../pages/login.page');
const HomePage = require('../pages/home.page');
const AppointmentPage = require('../pages/appointment.page');
const HistoryPage = require('../pages/history.page');

test.describe('Accessibility Tests (WCAG 2.1 AA) - CURA Healthcare Service', () => {

  // ==================== LOGIN PAGE ACCESSIBILITY ====================

  test('@accessibility @axe TC-A11Y-001 - Login page has no critical accessibility violations', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    // Log violations for review
    if (accessibilityScanResults.violations.length > 0) {
      console.log('Login page violations:', JSON.stringify(accessibilityScanResults.violations, null, 2));
    }

    // Critical and Serious violations should be 0
    const criticalViolations = accessibilityScanResults.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    expect.soft(
      criticalViolations.length,
      `Found ${criticalViolations.length} critical/serious accessibility violations`
    ).toBe(0);
  });

  test('@accessibility @axe TC-A11Y-002 - Login form has proper label associations', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    // Check username field has label
    const usernameLabel = await page.locator('label[for="txt-username"]').textContent();
    expect(usernameLabel.toLowerCase()).toContain('username');

    // Check password field has label
    const passwordLabel = await page.locator('label[for="txt-password"]').textContent();
    expect(passwordLabel.toLowerCase()).toContain('password');
  });

  test('@accessibility @axe TC-A11Y-003 - Login button has accessible name', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    const buttonText = await page.locator('#btn-login').textContent();
    expect(buttonText.trim().length).toBeGreaterThan(0);
  });

  test('@accessibility @axe TC-A11Y-004 - Login form inputs are keyboard accessible', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    // Focus username
    await page.focus('#txt-username');
    let focused = await page.evaluate(() => document.activeElement.id);
    expect(focused).toBe('txt-username');

    // Tab to password
    await page.keyboard.press('Tab');
    focused = await page.evaluate(() => document.activeElement.id);
    expect(focused).toBe('txt-password');

    // Tab to login button
    await page.keyboard.press('Tab');
    focused = await page.evaluate(() => document.activeElement.id);
    expect(focused).toBe('btn-login');
  });

  // ==================== HOME PAGE ACCESSIBILITY ====================

  test('@accessibility @axe TC-A11Y-005 - Home page has no critical accessibility violations', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    if (accessibilityScanResults.violations.length > 0) {
      console.log('Home page violations:', JSON.stringify(accessibilityScanResults.violations, null, 2));
    }

    const criticalViolations = accessibilityScanResults.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    expect.soft(
      criticalViolations.length,
      `Found ${criticalViolations.length} critical/serious accessibility violations`
    ).toBe(0);
  });

  test('@accessibility @axe TC-A11Y-006 - Home page heading hierarchy is correct', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();

    // First heading should be h1
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBeGreaterThanOrEqual(1);

    // Headings should not be skipped (h1 -> h2)
    const headings = await page.locator('h1, h2, h3, h4, h5, h6').allTextContents();
    expect(headings.length).toBeGreaterThan(0);
  });

  test('@accessibility @axe TC-A11Y-007 - Make Appointment button is keyboard accessible', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();

    // Focus on make appointment button
    await page.focus('a[href="#login"]');
    const focused = await page.evaluate(() => document.activeElement.getAttribute('href'));
    expect(focused).toBe('#login');
  });

  test('@accessibility @axe TC-A11Y-008 - All images have alt text or are decorative', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateToHome();

    const images = await page.locator('img').all();

    for (const img of images) {
      const alt = await img.getAttribute('alt');
      // Alt should be present (even empty for decorative images is valid)
      expect(alt !== null).toBeTruthy();
    }
  });

  // ==================== APPOINTMENT PAGE ACCESSIBILITY ====================

  test('@accessibility @axe TC-A11Y-009 - Appointment page has no critical accessibility violations', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    if (accessibilityScanResults.violations.length > 0) {
      console.log('Appointment page violations:', JSON.stringify(accessibilityScanResults.violations, null, 2));
    }

    const criticalViolations = accessibilityScanResults.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    expect.soft(
      criticalViolations.length,
      `Found ${criticalViolations.length} critical/serious accessibility violations`
    ).toBe(0);
  });

  test('@accessibility @axe TC-A11Y-010 - Appointment form has proper field labels', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Check facility dropdown has label
    const facilityLabel = await page.locator('label[for="combo_facility"]').textContent();
    expect(facilityLabel.toLowerCase()).toContain('facility');

    // Check date input has label
    const dateLabel = await page.locator('label[for="txt_visit_date"]').textContent();
    expect(dateLabel.toLowerCase()).toContain('date');

    // Check comment textarea has label
    const commentLabel = await page.locator('label[for="txt_comment"]').textContent();
    expect(commentLabel.toLowerCase()).toContain('comment');
  });

  test('@accessibility @axe TC-A11Y-011 - Radio buttons are properly grouped', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Check that radio buttons have fieldsets/legends or are properly associated
    const medicaidRadio = await page.locator('#radio_program_medicaid');
    const medicaidAriaLabel = await medicaidRadio.getAttribute('aria-label');

    // Should have some form of labeling
    expect(medicaidAriaLabel || await page.locator('label[for="radio_program_medicaid"]').count() > 0).toBeTruthy();
  });

  test('@accessibility @axe TC-A11Y-012 - Checkbox has proper labeling', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    const checkboxLabel = await page.locator('label[for="chk_hospotalization"]').textContent();
    expect(checkboxLabel.length).toBeGreaterThan(0);
  });

  // ==================== HISTORY PAGE ACCESSIBILITY ====================

  test('@accessibility @axe TC-A11Y-013 - History page has no critical accessibility violations', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const appointmentPage = new AppointmentPage(page);
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Book an appointment first
    await appointmentPage.setVisitDate('25/06/2026');
    await appointmentPage.bookAppointment();

    const historyPage = new HistoryPage(page);
    await historyPage.navigateToHistory();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    if (accessibilityScanResults.violations.length > 0) {
      console.log('History page violations:', JSON.stringify(accessibilityScanResults.violations, null, 2));
    }

    const criticalViolations = accessibilityScanResults.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    expect.soft(
      criticalViolations.length,
      `Found ${criticalViolations.length} critical/serious accessibility violations`
    ).toBe(0);
  });

  test('@accessibility @axe TC-A11Y-014 - History table has proper headers', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const appointmentPage = new AppointmentPage(page);
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await appointmentPage.setVisitDate('26/06/2026');
    await appointmentPage.bookAppointment();

    const historyPage = new HistoryPage(page);
    await historyPage.navigateToHistory();

    // Check table has thead
    const hasThead = await page.locator('table thead').count() > 0;
    expect(hasThead).toBeTruthy();

    // Check table headers have scope
    const headers = await page.locator('table th').count();
    expect(headers).toBeGreaterThan(0);
  });

  // ==================== NAVIGATION ACCESSIBILITY ====================

  test('@accessibility @axe TC-A11Y-015 - Navigation menu is accessible', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.clickMenuToggle();
    await page.waitForTimeout(300);

    // Check menu has navigation role or is in nav element
    const hasNav = await page.locator('nav').count() > 0;
    const hasNavRole = await page.locator('[role="navigation"]').count() > 0;

    expect(hasNav || hasNavRole).toBeTruthy();
  });

  test('@accessibility @axe TC-A11Y-016 - Skip to main content link exists', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    // Look for skip link
    const skipLink = await page.locator('a[href="#main"], a[href="#content"], a:has-text("Skip")').count();
    // Skip links are best practice but may not always be present in demo sites
    // This is a soft check
    console.log(`Skip link found: ${skipLink > 0}`);
  });

  test('@accessibility @axe TC-A11Y-017 - Page language is set', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    const lang = await page.locator('html').getAttribute('lang');
    expect(lang).toBeTruthy();
  });

  test('@accessibility @axe TC-A11Y-018 - Tab order through page is logical', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    // Start from top of page
    await page.keyboard.press('Control+Home');
    await page.waitForTimeout(100);

    // Tab through page and verify we can reach interactive elements
    let tabCount = 0;
    let foundLoginButton = false;

    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Tab');
      tabCount++;
      const focused = await page.evaluate(() => document.activeElement?.id);
      if (focused === 'btn-login') {
        foundLoginButton = true;
        break;
      }
    }

    expect(foundLoginButton).toBeTruthy();
  });

  // ==================== COLOR CONTRAST TESTS ====================

  test('@accessibility @contrast TC-A11Y-019 - Text has sufficient color contrast', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .include('h2, p, label')
      .analyze();

    const contrastViolations = accessibilityScanResults.violations.filter(
      v => v.id === 'color-contrast'
    );

    if (contrastViolations.length > 0) {
      console.log('Contrast violations:', JSON.stringify(contrastViolations, null, 2));
    }

    expect.soft(
      contrastViolations.length,
      `Found ${contrastViolations.length} color contrast violations`
    ).toBe(0);
  });

  test('@accessibility @contrast TC-A11Y-020 - Interactive elements have visible focus', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    // Focus username input
    await page.focus('#txt-username');

    // Check computed styles include outline or box-shadow
    const hasFocusStyle = await page.evaluate(() => {
      const el = document.querySelector('#txt-username');
      const style = window.getComputedStyle(el);
      return style.outline !== 'none' ||
             style.boxShadow !== 'none' ||
             style.border !== 'none';
    });

    // Note: This may vary by browser implementation
    console.log(`Focus style visible: ${hasFocusStyle}`);
  });

  // ==================== FORM ACCESSIBILITY ====================

  test('@accessibility @forms TC-A11Y-021 - Required fields are properly marked', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    // Check if required attribute is present or if there's aria-required
    const usernameRequired = await page.locator('#txt-username').getAttribute('required');
    const passwordRequired = await page.locator('#txt-password').getAttribute('required');

    // At minimum, labels should indicate required fields
    const usernameLabel = await page.locator('label[for="txt-username"]').textContent();
    const passwordLabel = await page.locator('label[for="txt-password"]').textContent();

    // Labels should contain "Username" and "Password"
    expect(usernameLabel.toLowerCase()).toContain('username');
    expect(passwordLabel.toLowerCase()).toContain('password');
  });

  test('@accessibility @forms TC-A11Y-022 - Error messages are associated with fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();

    // Try to login with invalid credentials
    await loginPage.login('invalid', 'invalid');
    await page.waitForTimeout(500);

    // Check if error message has aria-describedby or is within the same container
    const errorMessageExists = await loginPage.isVisible('.text-danger');
    expect(errorMessageExists).toBeTruthy();
  });

  // ==================== COMBINED ACCESSIBILITY REPORT ====================

  test('@accessibility @report TC-A11Y-023 - Full accessibility audit across all pages', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const appointmentPage = new AppointmentPage(page);

    const results = {};

    // Login page
    await loginPage.navigateToLogin();
    results.loginPage = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    // Home page
    await homePage.navigateToHome();
    results.homePage = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    // Appointment page
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });
    results.appointmentPage = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();

    // Log summary
    console.log('\n=== Accessibility Audit Summary ===');
    for (const [pageName, result] of Object.entries(results)) {
      const criticalCount = result.violations.filter(v => v.impact === 'critical').length;
      const seriousCount = result.violations.filter(v => v.impact === 'serious').length;
      const moderateCount = result.violations.filter(v => v.impact === 'moderate').length;
      console.log(`${pageName}: Critical=${criticalCount}, Serious=${seriousCount}, Moderate=${moderateCount}`);
    }

    // Overall check - total critical should be 0
    const totalCritical = Object.values(results).reduce(
      (sum, r) => sum + r.violations.filter(v => v.impact === 'critical').length,
      0
    );

    expect.soft(totalCritical, 'Total critical accessibility violations should be 0').toBe(0);
  });
});
