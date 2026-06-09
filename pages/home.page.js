const { expect } = require('@playwright/test');
const BasePage = require('./base.page');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.path = '/home.php';

    // Header
    this.mainHeading = 'h1';
    this.subHeading = 'h2';
    this.heroText = '.lead';
    this.makeAppointmentButton = 'a[href="#login"]';

    // Navigation
    this.menuToggle = '.navbar-toggle';
    this.menuHome = 'a[href="home.php"]';
    this.menuLogin = 'a[href="profile.php#login"]';
    this.menuLogout = 'a[href="authenticate.php?Logout"]';
    this.menuProfile = 'a[href="profile.php#profile"]';

    // Footer
    this.footerCopyright = 'footer p:last-child';
    this.topButton = 'footer .btn';

    // Sidebar elements
    this.bookAppointmentSidebar = 'a[href="https://katalon-demo-cura.herokuapp.com"]';
  }

  async navigateToHome() {
    await this.navigate(this.path);
    await this.waitForLoadState('domcontentloaded');
  }

  async getMainHeading() {
    return await this.getText(this.mainHeading);
  }

  async getSubHeading() {
    return await this.getText(this.subHeading);
  }

  async getHeroText() {
    return await this.getText(this.heroText);
  }

  async clickMakeAppointment() {
    await this.click(this.makeAppointmentButton);
    await this.waitForLoadState('domcontentloaded');
  }

  async isMakeAppointmentButtonVisible() {
    return await this.isVisible(this.makeAppointmentButton);
  }

  async isMakeAppointmentButtonClickable() {
    const href = await this.getAttribute(this.makeAppointmentButton, 'href');
    return href !== null;
  }

  async clickMenuToggle() {
    await this.click(this.menuToggle);
    await this.page.waitForTimeout(300);
  }

  async clickHomeMenu() {
    await this.click(this.menuHome);
    await this.waitForLoadState('domcontentloaded');
  }

  async clickLoginMenu() {
    await this.click(this.menuLogin);
    await this.waitForLoadState('domcontentloaded');
  }

  async clickLogoutMenu() {
    await this.click(this.menuLogout);
    await this.waitForLoadState('domcontentloaded');
  }

  async isHomeMenuActive() {
    const href = await this.getAttribute(this.menuHome, 'href');
    return href !== null;
  }

  async isLoggedIn() {
    await this.clickMenuToggle();
    await this.page.waitForTimeout(300);
    return await this.isVisible(this.menuLogout);
  }

  async scrollToFooter() {
    await this.scrollTo(this.footerCopyright);
  }

  async clickTopButton() {
    await this.click(this.topButton);
    await this.page.waitForTimeout(500);
  }

  async getFooterCopyrightText() {
    return await this.getText(this.footerCopyright);
  }
}

module.exports = HomePage;
