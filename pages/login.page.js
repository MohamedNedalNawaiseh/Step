const { expect } = require('@playwright/test');
const BasePage = require('./base.page');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.path = '/profile.php#login';

    // Selectors
    this.usernameInput = '#txt-username';
    this.passwordInput = '#txt-password';
    this.loginButton = '#btn-login';
    this.demoAccountUsername = 'input[name="username"][value="John Doe"]';
    this.demoAccountPassword = 'input[name="password"][value="ThisIsNotAPassword"]';
    this.loginErrorMessage = '.text-danger';
    this.loginHeading = 'h2';
    this.loginSubtitle = 'p';

    // Menu
    this.menuToggle = '.navbar-toggle';
    this.menuHome = 'a[href="home.php"]';
    this.menuLogin = 'a[href="profile.php#login"]';
    this.menuLogout = 'a[href="authenticate.php?Logout"]';

    // Footer
    this.footerText = 'footer';
    this.footerAddress = 'footer p:nth-child(2)';
    this.footerPhone = 'footer span';
    this.footerEmail = 'footer a[href^="mailto"]';
  }

  async navigateToLogin() {
    await this.navigate(this.path);
    await this.waitForLoadState('domcontentloaded');
  }

  async login(username, password) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async loginWithDemoAccount() {
    await this.fill(this.usernameInput, 'John Doe');
    await this.fill(this.passwordInput, 'ThisIsNotAPassword');
    await this.click(this.loginButton);
  }

  async getLoginErrorMessage() {
    const isVisible = await this.isVisible(this.loginErrorMessage);
    if (isVisible) {
      return await this.getText(this.loginErrorMessage);
    }
    return null;
  }

  async isLoginButtonEnabled() {
    return await this.isEnabled(this.loginButton);
  }

  async getLoginHeadingText() {
    return await this.getText(this.loginHeading);
  }

  async getLoginSubtitleText() {
    return await this.getText(this.loginSubtitle);
  }

  async getFooterText() {
    return await this.getText(this.footerText);
  }

  async getFooterAddress() {
    return await this.getText(this.footerAddress);
  }

  async getFooterPhone() {
    const phoneElement = await this.page.locator('footer').getByText('(678) 813-1KMS');
    return await phoneElement.textContent();
  }

  async getFooterEmail() {
    return await this.getText(this.footerEmail);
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

  async isLoggedIn() {
    await this.clickMenuToggle();
    await this.page.waitForTimeout(300);
    const isLogoutVisible = await this.isVisible(this.menuLogout);
    return isLogoutVisible;
  }

  async getDemoAccountUsername() {
    return await this.getInputValue(this.demoAccountUsername);
  }

  async getDemoAccountPassword() {
    return await this.getInputValue(this.demoAccountPassword);
  }
}

module.exports = LoginPage;
