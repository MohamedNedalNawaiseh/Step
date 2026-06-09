const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const HomePage = require('../pages/home.page');
const AppointmentPage = require('../pages/appointment.page');
const HistoryPage = require('../pages/history.page');
const ProfilePage = require('../pages/profile.page');
const { TEST_DATA } = require('./helpers/test.data');

test.describe('Navigation Tests - CURA Healthcare Service', () => {

  let loginPage;
  let homePage;
  let appointmentPage;
  let historyPage;
  let profilePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    appointmentPage = new AppointmentPage(page);
    historyPage = new HistoryPage(page);
    profilePage = new ProfilePage(page);
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  // ==================== HOME PAGE NAVIGATION TESTS ====================

  test('@smoke @navigation TC-NAV-001 - Home page loads correctly', async () => {
    await homePage.navigateToHome();

    await expect(page).toHaveURL(/home\.php/);
    await expect(homePage.mainHeading).toHaveText('CURA Healthcare Service');
    await expect(homePage.subHeading).toHaveText('We Care About Your Health');
  });

  test('@smoke @navigation TC-NAV-002 - Make Appointment button redirects to login (when logged out)', async ({ page }) => {
    // Ensure logged out
    await loginPage.navigateToLogin();
    await loginPage.clickMenuToggle();
    await loginPage.clickLogoutMenu();
    await page.waitForTimeout(500);

    // Click Make Appointment
    await homePage.clickMakeAppointment();

    // Should redirect to login
    await page.waitForURL(/profile\.php/, { timeout: 10000 });
  });

  test('@smoke @navigation TC-NAV-003 - Clicking CURA Healthcare logo goes to home', async () => {
    await loginPage.navigateToLogin();

    // Click on CURA Healthcare link in menu
    await loginPage.click('a[href="home.php"]');
    await page.waitForURL(/home\.php/, { timeout: 10000 });

    await expect(homePage.mainHeading).toHaveText('CURA Healthcare Service');
  });

  // ==================== MENU NAVIGATION TESTS (LOGGED OUT) ====================

  test('@smoke @navigation TC-NAV-004 - Menu shows Home and Login when logged out', async () => {
    await loginPage.navigateToLogin();
    await loginPage.clickMenuToggle();
    await page.waitForTimeout(300);

    const homeVisible = await loginPage.isVisible('a[href="home.php"]');
    const loginVisible = await loginPage.isVisible('a[href="profile.php#login"]');
    const logoutVisible = await loginPage.isVisible('a[href="authenticate.php?Logout"]');

    expect(homeVisible).toBeTruthy();
    expect(loginVisible).toBeTruthy();
    expect(logoutVisible).toBeFalsy();
  });

  test('@regression @navigation TC-NAV-005 - Menu navigation works when logged out', async ({ page }) => {
    await loginPage.navigateToLogin();
    await loginPage.clickMenuToggle();

    // Click Home
    await page.click('a[href="home.php"]');
    await page.waitForURL(/home\.php/, { timeout: 10000 });
    expect(page.url()).toContain('home.php');

    // Go back to login page
    await loginPage.clickMenuToggle();
    await page.click('a[href="profile.php#login"]');
    await page.waitForURL(/profile\.php/, { timeout: 10000 });
    expect(page.url()).toContain('profile.php');
  });

  // ==================== MENU NAVIGATION TESTS (LOGGED IN) ====================

  test('@smoke @navigation TC-NAV-006 - Menu shows all options when logged in', async ({ page }) => {
    await loginPage.navigateToLogin();
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await appointmentPage.clickMenuToggle();
    await page.waitForTimeout(300);

    const homeVisible = await appointmentPage.isVisible('a[href="home.php"]');
    const appointmentVisible = await appointmentPage.isVisible('a[href="appointment.php"]');
    const historyVisible = await appointmentPage.isVisible('a[href="history.php"]');
    const profileVisible = await appointmentPage.isVisible('a[href="profile.php#profile"]');
    const logoutVisible = await appointmentPage.isVisible('a[href="authenticate.php?Logout"]');

    expect(homeVisible).toBeTruthy();
    expect(appointmentVisible).toBeTruthy();
    expect(historyVisible).toBeTruthy();
    expect(profileVisible).toBeTruthy();
    expect(logoutVisible).toBeTruthy();
  });

  test('@smoke @navigation TC-NAV-007 - Navigate to Home from Appointment page', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await appointmentPage.clickMenuToggle();
    await appointmentPage.clickHomeMenu();

    await page.waitForURL(/home\.php/, { timeout: 10000 });
    expect(page.url()).toContain('home.php');
  });

  test('@smoke @navigation TC-NAV-008 - Navigate to Appointment page from Home', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await homePage.clickMenuToggle();
    await homePage.clickAppointmentMenu();

    await page.waitForURL(/appointment\.php/, { timeout: 10000 });
    expect(page.url()).toContain('appointment.php');
  });

  test('@smoke @navigation TC-NAV-009 - Navigate to History page from Home', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await homePage.clickMenuToggle();
    await homePage.clickHistoryMenu();

    await page.waitForURL(/history\.php/, { timeout: 10000 });
    expect(page.url()).toContain('history.php');
  });

  test('@smoke @navigation TC-NAV-010 - Navigate to Profile page from Home', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await homePage.clickMenuToggle();
    await homePage.clickProfileMenu();

    await page.waitForURL(/profile\.php/, { timeout: 10000 });
    expect(page.url()).toContain('profile.php');
  });

  // ==================== DIRECT URL ACCESS TESTS ====================

  test('@smoke @navigation TC-NAV-011 - Direct access to home page works', async () => {
    await homePage.navigateToHome();
    await expect(page).toHaveURL(/home\.php/);
  });

  test('@smoke @navigation TC-NAV-012 - Direct access to login page works', async () => {
    await loginPage.navigateToLogin();
    await expect(page).toHaveURL(/profile\.php/);
  });

  test('@regression @navigation TC-NAV-013 - Direct access to appointment page requires login', async ({ page }) => {
    // Go directly to appointment page without login
    await page.goto('https://katalon-demo-cura.herokuapp.com/appointment.php');

    // Should redirect to login
    await page.waitForURL(/profile\.php/, { timeout: 10000 });
  });

  test('@regression @navigation TC-NAV-014 - Direct access to history page requires login', async ({ page }) => {
    // Go directly to history page without login
    await page.goto('https://katalon-demo-cura.herokuapp.com/history.php');

    // Should redirect to login
    await page.waitForURL(/profile\.php/, { timeout: 10000 });
  });

  test('@regression @navigation TC-NAV-015 - Direct access to profile page requires login', async ({ page }) => {
    // Go directly to profile page without login
    await page.goto('https://katalon-demo-cura.herokuapp.com/profile.php#profile');

    // Should redirect to login
    await page.waitForURL(/profile\.php/, { timeout: 10000 });
  });

  // ==================== BOOKMARK/FRIENDLY URL TESTS ====================

  test('@regression @navigation TC-NAV-016 - Back button works after login', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Go back
    await page.goBack();
    await page.waitForTimeout(500);

    // Should still be logged in
    await appointmentPage.clickMenuToggle();
    const isLoggedIn = await appointmentPage.isVisible('a[href="authenticate.php?Logout"]');
    expect(isLoggedIn).toBeTruthy();
  });

  test('@regression @navigation TC-NAV-017 - Forward button works after back', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Go back
    await page.goBack();
    await page.waitForTimeout(500);

    // Go forward
    await page.goForward();
    await page.waitForTimeout(500);

    // Should be back on appointment page
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });
  });

  // ==================== PAGE RELOAD TESTS ====================

  test('@smoke @navigation TC-NAV-018 - Home page reloads correctly', async ({ page }) => {
    await homePage.navigateToHome();
    await page.reload();
    await page.waitForURL(/home\.php/, { timeout: 10000 });
    await expect(homePage.mainHeading).toHaveText('CURA Healthcare Service');
  });

  test('@smoke @navigation TC-NAV-019 - Login page reloads correctly', async ({ page }) => {
    await loginPage.navigateToLogin();
    await page.reload();
    await page.waitForURL(/profile\.php/, { timeout: 10000 });
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('@smoke @navigation TC-NAV-020 - Appointment page reloads correctly when logged in', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    await page.reload();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });
    await expect(appointmentPage.bookAppointmentButton).toBeVisible();
  });

  // ==================== PAGE FOOTER TESTS ====================

  test('@regression @navigation TC-NAV-021 - Footer displays on home page', async () => {
    await homePage.navigateToHome();
    await homePage.scrollToFooter();

    const footerText = await homePage.getFooterCopyrightText();
    expect(footerText).toContain('Copyright © CURA Healthcare Service');
  });

  test('@regression @navigation TC-NAV-022 - Footer displays on login page', async () => {
    await loginPage.navigateToLogin();

    const footerText = await loginPage.getFooterText();
    expect(footerText).toContain('Atlanta');
    expect(footerText).toContain('info@katalon.com');
  });

  test('@regression @navigation TC-NAV-023 - Top button scrolls to top on home page', async ({ page }) => {
    await homePage.navigateToHome();

    // Scroll down
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);

    // Click top button
    await homePage.clickTopButton();
    await page.waitForTimeout(500);

    // Should be at top
    const scrollPosition = await page.evaluate(() => window.scrollY);
    expect(scrollPosition).toBe(0);
  });

  // ==================== CROSS-PAGE NAVIGATION TESTS ====================

  test('@smoke @navigation TC-NAV-024 - Navigate through all pages logged in', async ({ page }) => {
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // Home
    await appointmentPage.clickMenuToggle();
    await appointmentPage.clickHomeMenu();
    await page.waitForURL(/home\.php/, { timeout: 10000 });

    // Appointment
    await homePage.clickMenuToggle();
    await homePage.clickAppointmentMenu();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });

    // History
    await appointmentPage.clickMenuToggle();
    await appointmentPage.clickHistoryMenu();
    await page.waitForURL(/history\.php/, { timeout: 10000 });

    // Profile
    await historyPage.clickMenuToggle();
    await historyPage.clickProfileMenu();
    await page.waitForURL(/profile\.php/, { timeout: 10000 });

    // Logout
    await profilePage.clickMenuToggle();
    await profilePage.clickLogoutMenu();
    await page.waitForURL(/profile\.php/, { timeout: 10000 });

    // Verify logged out
    await expect(loginPage.loginButton).toBeVisible();
  });
});
