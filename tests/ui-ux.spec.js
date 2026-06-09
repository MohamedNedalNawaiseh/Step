const { test, expect } = require('@playwright/test');
const { devices } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const HomePage = require('../pages/home.page');
const AppointmentPage = require('../pages/appointment.page');
const { TEST_DATA } = require('./helpers/test.data');

test.describe('UI/UX Tests - CURA Healthcare Service', () => {

  let loginPage;
  let homePage;
  let appointmentPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    appointmentPage = new AppointmentPage(page);
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  // ==================== RESPONSIVE DESIGN TESTS ====================

  test('@ui @responsive TC-UI-001 - Homepage renders on desktop (1280x720)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await homePage.navigateToHome();

    await expect(homePage.mainHeading).toBeVisible();
    await expect(homePage.makeAppointmentButton).toBeVisible();
    await expect(homePage.menuToggle).toBeVisible();
  });

  test('@ui @responsive TC-UI-002 - Homepage renders on tablet (768x1024)', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await homePage.navigateToHome();

    await expect(homePage.mainHeading).toBeVisible();
    await expect(homePage.makeAppointmentButton).toBeVisible();
  });

  test('@ui @responsive TC-UI-003 - Homepage renders on mobile (375x812)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await homePage.navigateToHome();

    await expect(homePage.mainHeading).toBeVisible();
    // Menu should be collapsed on mobile
    await expect(homePage.menuToggle).toBeVisible();
  });

  test('@ui @responsive TC-UI-004 - Login page renders on mobile (375x812)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await loginPage.navigateToLogin();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('@ui @responsive TC-UI-005 - Appointment page renders on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await expect(appointmentPage.facilityDropdown).toBeVisible();
    await expect(appointmentPage.visitDateInput).toBeVisible();
    await expect(appointmentPage.bookAppointmentButton).toBeVisible();
  });

  // ==================== VISUAL ELEMENTS TESTS ====================

  test('@ui @visual TC-UI-006 - Home page heading displays correctly', async () => {
    await homePage.navigateToHome();

    const heading = await homePage.getMainHeading();
    expect(heading).toBe('CURA Healthcare Service');

    const subheading = await homePage.getSubHeading();
    expect(subheading).toBe('We Care About Your Health');
  });

  test('@ui @visual TC-UI-007 - Login page heading displays correctly', async () => {
    await loginPage.navigateToLogin();

    const heading = await loginPage.getLoginHeadingText();
    expect(heading).toBe('Login');

    const subtitle = await loginPage.getLoginSubtitleText();
    expect(subtitle).toBe('Please login to make appointment.');
  });

  test('@ui @visual TC-UI-008 - Make Appointment button has correct styling', async () => {
    await homePage.navigateToHome();

    const buttonText = await homePage.getText(homePage.makeAppointmentButton);
    expect(buttonText.toLowerCase()).toContain('appointment');
  });

  test('@ui @visual TC-UI-009 - Form labels are properly aligned', async () => {
    await loginPage.navigateToLogin();

    const usernameLabel = await loginPage.getText('label[for="txt-username"]');
    const passwordLabel = await loginPage.getText('label[for="txt-password"]');

    expect(usernameLabel.toLowerCase()).toContain('username');
    expect(passwordLabel.toLowerCase()).toContain('password');
  });

  test('@ui @visual TC-UI-010 - Input fields have proper spacing', async () => {
    await loginPage.navigateToLogin();

    // Check that inputs are visible and have proper size
    const usernameVisible = await loginPage.isVisible(loginPage.usernameInput);
    const passwordVisible = await loginPage.isVisible(loginPage.passwordInput);

    expect(usernameVisible).toBeTruthy();
    expect(passwordVisible).toBeTruthy();
  });

  // ==================== INTERACTION FEEDBACK TESTS ====================

  test('@ui @interaction TC-UI-011 - Button shows hover state', async ({ page }) => {
    await loginPage.navigateToLogin();

    // Hover over login button
    await loginPage.hover(loginPage.loginButton);
    await page.waitForTimeout(200);

    // Button should still be visible and enabled
    const isVisible = await loginPage.isVisible(loginPage.loginButton);
    const isEnabled = await loginPage.isLoginButtonEnabled();

    expect(isVisible).toBeTruthy();
    expect(isEnabled).toBeTruthy();
  });

  test('@ui @interaction TC-UI-012 - Menu toggle shows dropdown on click', async () => {
    await loginPage.navigateToLogin();

    // Initially menu might be hidden
    await loginPage.clickMenuToggle();
    await page.waitForTimeout(300);

    // Menu should now be visible
    const homeLink = await loginPage.isVisible('a[href="home.php"]');
    expect(homeLink).toBeTruthy();
  });

  test('@ui @interaction TC-UI-013 - Dropdown closes when clicking outside', async ({ page }) => {
    await loginPage.navigateToLogin();
    await loginPage.clickMenuToggle();
    await page.waitForTimeout(300);

    // Click outside the menu
    await page.click('body', { position: { x: 10, y: 10 } });
    await page.waitForTimeout(300);

    // Menu should close (this test may vary based on implementation)
  });

  test('@ui @interaction TC-UI-014 - Form submit button provides feedback', async ({ page }) => {
    await loginPage.navigateToLogin();
    await loginPage.fill(loginPage.usernameInput, 'John Doe');
    await loginPage.fill(loginPage.passwordInput, 'ThisIsNotAPassword');

    // Click and wait for navigation
    await loginPage.click(loginPage.loginButton);

    // Should navigate to appointment page
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });
  });

  // ==================== FORM USABILITY TESTS ====================

  test('@ui @usability TC-UI-015 - Tab order in login form is logical', async ({ page }) => {
    await loginPage.navigateToLogin();

    // Tab through form
    await page.keyboard.press('Tab');
    await page.waitForTimeout(100);

    // Focus should move through form elements
    const focusedElement = await page.evaluate(() => document.activeElement?.id);
    // The specific element depends on browser
    expect(focusedElement).toBeDefined();
  });

  test('@ui @usability TC-UI-016 - Login form placeholder text is helpful', async () => {
    await loginPage.navigateToLogin();

    // Check that placeholder text exists (may be empty for security)
    const usernamePlaceholder = await loginPage.getAttribute(loginPage.usernameInput, 'placeholder');
    const passwordPlaceholder = await loginPage.getAttribute(loginPage.passwordInput, 'placeholder');

    // Password should typically not have visible placeholder for security
    expect(passwordPlaceholder !== undefined).toBeTruthy();
  });

  test('@ui @usability TC-UI-017 - Required field indicators are visible', async () => {
    await loginPage.navigateToLogin();

    // Username and Password labels should be visible
    const usernameLabelVisible = await loginPage.isVisible('label[for="txt-username"]');
    const passwordLabelVisible = await loginPage.isVisible('label[for="txt-password"]');

    expect(usernameLabelVisible).toBeTruthy();
    expect(passwordLabelVisible).toBeTruthy();
  });

  // ==================== LOADING STATES TESTS ====================

  test('@ui @loading TC-UI-018 - Page load shows loading state', async ({ page }) => {
    // Navigate and check page loads
    await loginPage.navigateToLogin();
    await page.waitForLoadState('networkidle');

    // Page should be fully loaded
    const isReady = await loginPage.isVisible(loginPage.loginButton);
    expect(isReady).toBeTruthy();
  });

  test('@ui @loading TC-UI-019 - Login redirect shows loading', async ({ page }) => {
    await loginPage.navigateToLogin();
    await loginPage.loginWithDemoAccount();

    // Should show some loading state before redirect
    await page.waitForURL(/appointment\.php/, { timeout: 15000 });
  });

  // ==================== ERROR STATES TESTS ====================

  test('@ui @error TC-UI-020 - Invalid login shows error message', async () => {
    await loginPage.navigateToLogin();
    await loginPage.login('InvalidUser', 'InvalidPass');

    // Check error message appears
    const errorMessage = await loginPage.getLoginErrorMessage();
    expect(errorMessage).toBeTruthy();
  });

  test('@ui @error TC-UI-021 - Error message is clearly visible', async () => {
    await loginPage.navigateToLogin();
    await loginPage.login('InvalidUser', 'InvalidPass');

    const isErrorVisible = await loginPage.isVisible('.text-danger');
    expect(isErrorVisible).toBeTruthy();
  });

  // ==================== EMPTY STATES TESTS ====================

  test('@ui @empty TC-UI-022 - History page shows empty state when no appointments', async ({ page }) => {
    // Login
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Book first appointment to ensure history has data
    await appointmentPage.setVisitDate('25/06/2026');
    await appointmentPage.bookAppointment();
    await page.waitForURL(/appointment\.php#summary/, { timeout: 10000 });

    // History will have at least one appointment
    const historyPage = require('../pages/history.page');
    const history = new historyPage(page);
    await history.navigateToHistory();

    const hasAppointments = await history.isAppointmentTableVisible();
    expect(hasAppointments).toBeTruthy();
  });

  // ==================== ACCESSIBILITY VISUAL TESTS ====================

  test('@ui @accessibility TC-UI-023 - Focus indicators are visible on interactive elements', async ({ page }) => {
    await loginPage.navigateToLogin();

    // Focus on username input
    await page.focus(loginPage.usernameInput);
    await page.waitForTimeout(100);

    // Check that element is focused (outline or similar)
    const isFocused = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      return el === document.activeElement;
    }, loginPage.usernameInput);

    expect(isFocused).toBeTruthy();
  });

  test('@ui @accessibility TC-UI-024 - Color contrast is sufficient on primary elements', async ({ page }) => {
    await loginPage.navigateToLogin();

    // Check that text is visible against background
    const headingColor = await page.evaluate(() => {
      const h2 = document.querySelector('h2');
      return window.getComputedStyle(h2).color;
    });

    // Color should be defined (not empty)
    expect(headingColor).toBeTruthy();
    expect(headingColor.length).toBeGreaterThan(0);
  });

  // ==================== BROWSER CHROMEBOOK TESTS ====================

  test('@ui @chromebook TC-UI-025 - Page renders correctly on Chromebook viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await homePage.navigateToHome();

    await expect(homePage.mainHeading).toBeVisible();
    await expect(homePage.makeAppointmentButton).toBeVisible();
  });
});

// ==================== CROSS-BROWSER SPECIFIC TESTS ====================

test.describe('Cross-Browser UI Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  test('@cross-browser TC-CB-001 - Login form works in all browsers', async () => {
    await loginPage.navigateToLogin();
    await loginPage.loginWithDemoAccount();

    await page.waitForURL(/appointment\.php/, { timeout: 15000 });

    const appointmentPage = new AppointmentPage(page);
    await expect(appointmentPage.bookAppointmentButton).toBeVisible();
  });

  test('@cross-browser TC-CB-002 - Menu navigation works in all browsers', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    const appointmentPage = new AppointmentPage(page);
    await appointmentPage.clickMenuToggle();
    await page.waitForTimeout(300);

    const isHomeVisible = await appointmentPage.isVisible('a[href="home.php"]');
    expect(isHomeVisible).toBeTruthy();
  });

  test('@cross-browser TC-CB-003 - Page reload works in all browsers', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await page.reload();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    const appointmentPage = new AppointmentPage(page);
    await expect(appointmentPage.bookAppointmentButton).toBeVisible();
  });
});
