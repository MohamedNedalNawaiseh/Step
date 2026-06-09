const { expect } = require('@playwright/test');

class BasePage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://katalon-demo-cura.herokuapp.com';
  }

  async navigate(path = '') {
    await this.page.goto(`${this.baseUrl}${path}`, { waitUntil: 'networkidle' });
  }

  async getTitle() {
    return await this.page.title();
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async takeScreenshot(name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const path = `tests/screenshots/${name}_${timestamp}.png`;
    await this.page.screenshot({ path, fullPage: true });
    return path;
  }

  async waitForSelector(selector, options = {}) {
    await this.page.waitForSelector(selector, { state: 'visible', timeout: 10000, ...options });
  }

  async click(selector) {
    await this.waitForSelector(selector);
    await this.page.click(selector);
  }

  async fill(selector, text) {
    await this.waitForSelector(selector);
    await this.page.fill(selector, text);
  }

  async getText(selector) {
    await this.waitForSelector(selector);
    return await this.page.textContent(selector);
  }

  async getAttribute(selector, attribute) {
    await this.waitForSelector(selector);
    return await this.page.getAttribute(selector, attribute);
  }

  async isVisible(selector) {
    return await this.page.isVisible(selector);
  }

  async isEnabled(selector) {
    const isDisabled = await this.page.getAttribute(selector, 'disabled');
    return isDisabled === null;
  }

  async isChecked(selector) {
    return await this.page.isChecked(selector);
  }

  async selectOption(selector, value) {
    await this.waitForSelector(selector);
    await this.page.selectOption(selector, value);
  }

  async check(selector) {
    const isAlreadyChecked = await this.isChecked(selector);
    if (!isAlreadyChecked) {
      await this.page.check(selector);
    }
  }

  async uncheck(selector) {
    const isAlreadyChecked = await this.isChecked(selector);
    if (isAlreadyChecked) {
      await this.page.uncheck(selector);
    }
  }

  async hover(selector) {
    await this.waitForSelector(selector);
    await this.page.hover(selector);
  }

  async scrollTo(selector) {
    await this.waitForSelector(selector);
    await this.page.evaluate((sel) => {
      document.querySelector(sel).scrollIntoView();
    }, selector);
  }

  async getInputValue(selector) {
    await this.waitForSelector(selector);
    return await this.page.inputValue(selector);
  }

  async pressKey(selector, key) {
    await this.waitForSelector(selector);
    await this.page.press(selector, key);
  }

  async waitForURL(urlPattern, options = {}) {
    await this.page.waitForURL(urlPattern, { timeout: 30000, ...options });
  }

  async waitForLoadState(state = 'networkidle') {
    await this.page.waitForLoadState(state);
  }

  async closeModalByEscape() {
    await this.page.keyboard.press('Escape');
    await this.page.waitForTimeout(300);
  }

  async closeModalByClickOutside(modalSelector, overlaySelector = 'body') {
    await this.page.click(overlaySelector, { position: { x: 10, y: 10 } });
    await this.page.waitForTimeout(300);
  }

  async getAllTexts(selector) {
    const elements = await this.page.locator(selector).all();
    return Promise.all(elements.map(el => el.textContent()));
  }

  async getAllVisibleTexts(selector) {
    const elements = await this.page.locator(selector).all();
    const texts = [];
    for (const el of elements) {
      if (await el.isVisible()) {
        texts.push(await el.textContent());
      }
    }
    return texts;
  }

  async expectElementToHaveText(selector, expectedText) {
    await this.waitForSelector(selector);
    await expect(this.page.locator(selector)).toHaveText(expectedText);
  }

  async expectElementToBeVisible(selector) {
    await this.waitForSelector(selector);
    await expect(this.page.locator(selector)).toBeVisible();
  }

  async expectElementToBeHidden(selector) {
    await expect(this.page.locator(selector)).toBeHidden();
  }

  async expectUrlToContain(text) {
    await expect(this.page).toHaveURL(new RegExp(text));
  }
}

module.exports = BasePage;
