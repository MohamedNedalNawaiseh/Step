const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const HomePage = require('../pages/home.page');
const AppointmentPage = require('../pages/appointment.page');
const HistoryPage = require('../pages/history.page');
const { TEST_DATA } = require('./helpers/test.data');

test.describe('Authentication Tests - CURA Healthcare Service', () => {

  let loginPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    await loginPage.navigateToLogin();
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  // ==================== LOGIN PAGE TESTS ====================

  test('@smoke @auth TC-AUTH-001 - Login page renders correctly', async ({ page }) => {
    // Verify page loads and displays login form
    await expect(page).toHaveURL(/profile\.php/);
    await expect(page.locator('h2')).toHaveText('Login');
    await expect(page.locator('p')).toContainText('Please login to make appointment');
  });

  test('@smoke @auth TC-AUTH-002 - Demo account credentials are pre-filled', async ({ page }) => {
    // Check demo account credentials are visible
    const demoUsername = await loginPage.getDemoAccountUsername();
    const demoPassword = await loginPage.getDemoAccountPassword();

    expect(demoUsername).toBe('John Doe');
    expect(demoPassword).toBe('ThisIsNotAPassword');
  });

  test('@smoke @auth TC-AUTH-003 - Login with valid credentials succeeds', async ({ page }) => {
    // Perform login with demo account
    await loginPage.login(TEST_DATA.demoAccount.valid.username, TEST_DATA.demoAccount.valid.password);

    // Verify redirect to appointment page (logged in state)
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Verify user is logged in by checking for logout menu
    await loginPage.clickMenuToggle();
    const isLogoutVisible = await loginPage.isVisible('a[href="authenticate.php?Logout"]');
    expect(isLogoutVisible).toBeTruthy();
  });

  test('@smoke @auth TC-AUTH-004 - Login with valid credentials shows appointment page', async ({ page }) => {
    await loginPage.loginWithDemoAccount();

    // Should redirect to appointment page
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Verify appointment form is visible
    const appointmentPage = new AppointmentPage(page);
    await expect(appointmentPage.bookAppointmentButton).toBeVisible();
  });

  test('@regression @auth TC-AUTH-005 - Login with invalid credentials shows error', async ({ page }) => {
    // Login with wrong credentials
    await loginPage.login(
      TEST_DATA.demoAccount.invalid.username,
      TEST_DATA.demoAccount.invalid.password
    );

    // Should stay on login page
    await expect(page).toHaveURL(/profile\.php/);

    // Check for error message
    const errorMessage = await loginPage.getLoginErrorMessage();
    expect(errorMessage).toBeTruthy();
  });

  test('@regression @auth TC-AUTH-006 - Login with empty username shows error', async ({ page }) => {
    await loginPage.fill(loginPage.passwordInput, TEST_DATA.demoAccount.valid.password);
    await loginPage.click(loginPage.loginButton);

    // Should show validation error
    const errorMessage = await loginPage.getLoginErrorMessage();
    expect(errorMessage).toBeTruthy();
  });

  test('@regression @auth TC-AUTH-007 - Login with empty password shows error', async ({ page }) => {
    await loginPage.fill(loginPage.usernameInput, TEST_DATA.demoAccount.valid.username);
    await loginPage.click(loginPage.loginButton);

    // Should show validation error
    const errorMessage = await loginPage.getLoginErrorMessage();
    expect(errorMessage).toBeTruthy();
  });

  test('@regression @auth TC-AUTH-008 - Login with empty username and password shows error', async ({ page }) => {
    await loginPage.click(loginPage.loginButton);

    // Should show validation error
    const errorMessage = await loginPage.getLoginErrorMessage();
    expect(errorMessage).toBeTruthy();
  });

  test('@regression @auth TC-AUTH-009 - Login button is visible and enabled', async ({ page }) => {
    const isButtonVisible = await loginPage.isVisible(loginPage.loginButton);
    const isButtonEnabled = await loginPage.isLoginButtonEnabled();

    expect(isButtonVisible).toBeTruthy();
    expect(isButtonEnabled).toBeTruthy();
  });

  test('@smoke @auth TC-AUTH-010 - Login fields accept input correctly', async ({ page }) => {
    const testUsername = 'TestUser123';
    const testPassword = 'TestPassword456';

    await loginPage.fill(loginPage.usernameInput, testUsername);
    await loginPage.fill(loginPage.passwordInput, testPassword);

    const usernameValue = await loginPage.getInputValue(loginPage.usernameInput);
    const passwordValue = await loginPage.getInputValue(loginPage.passwordInput);

    expect(usernameValue).toBe(testUsername);
    expect(passwordValue).toBe(testPassword);
  });

  test('@regression @auth TC-AUTH-011 - Login page has all required elements', async ({ page }) => {
    // Check all required form elements exist
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // Check menu links
    await expect(loginPage.menuHome).toBeVisible();
    await expect(loginPage.menuLogin).toBeVisible();
  });

  test('@regression @auth TC-AUTH-012 - Login page footer displays correctly', async ({ page }) => {
    const footerText = await loginPage.getFooterText();

    expect(footerText).toContain('Atlanta');
    expect(footerText).toContain('550 Pharr Road');
    expect(footerText).toContain('(678) 813-1KMS');
    expect(footerText).toContain('info@katalon.com');
  });

  // ==================== LOGOUT TESTS ====================

  test('@smoke @auth TC-AUTH-013 - Logout redirects to login page', async ({ page }) => {
    // Login first
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Navigate to home and logout
    const home = new HomePage(page);
    await home.clickMenuToggle();
    await home.clickLogoutMenu();

    // Should redirect to login page
    await page.waitForURL(/profile\.php/, { timeout: 10000 });

    // Verify login form is visible again
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('@smoke @auth TC-AUTH-014 - After logout, user cannot access protected pages', async ({ page }) => {
    // Login first
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Logout
    const home = new HomePage(page);
    await home.clickMenuToggle();
    await home.clickLogoutMenu();
    await page.waitForURL(/profile\.php/, { timeout: 10000 });

    // Try to access appointment page directly
    await page.goto('https://katalon-demo-cura.herokuapp.com/appointment.php');

    // Should redirect to login
    await page.waitForURL(/profile\.php/, { timeout: 10000 });
  });

  test('@regression @auth TC-AUTH-015 - After logout, user cannot access history page', async ({ page }) => {
    // Login first
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Logout
    const home = new HomePage(page);
    await home.clickMenuToggle();
    await home.clickLogoutMenu();
    await page.waitForURL(/profile\.php/, { timeout: 10000 });

    // Try to access history page directly
    await page.goto('https://katalon-demo-cura.herokuapp.com/history.php');

    // Should redirect to login
    await page.waitForURL(/profile\.php/, { timeout: 10000 });
  });

  // ==================== SESSION MANAGEMENT TESTS ====================

  test('@smoke @auth TC-AUTH-016 - Session persists across page refresh', async ({ page }) => {
    // Login
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Refresh page
    await page.reload();

    // Should still be logged in
    const appointmentPage = new AppointmentPage(page);
    await expect(appointmentPage.bookAppointmentButton).toBeVisible();
  });

  test('@regression @auth TC-AUTH-017 - Menu shows correct items when logged in', async ({ page }) => {
    // Login
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Open menu
    await loginPage.clickMenuToggle();
    await page.waitForTimeout(300);

    // Should show Home, Appointment, History, Profile, Logout
    const menuItems = await loginPage.getAllVisibleTexts('.nav.navbar-nav li a');

    expect(menuItems.some(item => item.includes('Home'))).toBeTruthy();
    expect(menuItems.some(item => item.includes('Appointment'))).toBeTruthy();
    expect(menuItems.some(item => item.includes('History'))).toBeTruthy();
    expect(menuItems.some(item => item.includes('Logout'))).toBeTruthy();
  });

  test('@regression @auth TC-AUTH-018 - Menu shows correct items when logged out', async ({ page }) => {
    // Ensure we're on login page (logged out state)
    await loginPage.clickMenuToggle();
    await page.waitForTimeout(300);

    // Should show Home and Login
    const menuItems = await loginPage.getAllVisibleTexts('.nav.navbar-nav li a');

    expect(menuItems.some(item => item.includes('Home'))).toBeTruthy();
    expect(menuItems.some(item => item.includes('Login'))).toBeTruthy();
  });

  // ==================== NAVIGATION TESTS ====================

  test('@smoke @auth TC-AUTH-019 - Clicking Login menu shows login form', async ({ page }) => {
    await loginPage.clickMenuToggle();
    await loginPage.clickLoginMenu();

    await expect(page).toHaveURL(/profile\.php/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('@smoke @auth TC-AUTH-020 - Clicking Home menu from login page works', async ({ page }) => {
    await loginPage.clickMenuToggle();
    await loginPage.clickHomeMenu();

    await expect(page).toHaveURL(/home\.php/);
    const homePage = new HomePage(page);
    await expect(homePage.mainHeading).toHaveText('CURA Healthcare Service');
  });
});
