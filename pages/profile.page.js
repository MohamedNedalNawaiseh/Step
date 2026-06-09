const { expect } = require('@playwright/test');
const BasePage = require('./base.page');

class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.path = '/profile.php#profile';

    // Profile Elements
    this.profileHeading = 'h2';
    this.profileName = '#profile-name';
    this.profileDescription = '#profile-description';
    this.profileCard = '.profile-card';

    // Profile Form
    this.firstNameInput = '#first-name';
    this.lastNameInput = '#last-name';
    this.emailInput = '#email';
    this.phoneInput = '#phone';
    this.dateOfBirthInput = '#dob';
    this.addressInput = '#address';
    this.cityInput = '#city';
    this.zipCodeInput = '#zip';
    this.countryInput = '#country';

    // Save Button
    this.saveProfileButton = '#btn-save-profile';

    // Success/Error Messages
    this.successMessage = '.alert-success';
    this.errorMessage = '.alert-danger';

    // Navigation Menu
    this.menuToggle = '.navbar-toggle';
    this.menuHome = 'a[href="home.php"]';
    this.menuAppointment = 'a[href="appointment.php"]';
    this.menuHistory = 'a[href="history.php"]';
    this.menuProfile = 'a[href="profile.php#profile"]';
    this.menuLogout = 'a[href="authenticate.php?Logout"]';

    // Tab Navigation within profile
    this.tabProfile = 'a[href="#profile"]';
    this.tabSettings = 'a[href="#settings"]';
  }

  async navigateToProfile() {
    await this.navigate(this.path);
    await this.waitForLoadState('domcontentloaded');
  }

  async getProfileHeading() {
    return await this.getText(this.profileHeading);
  }

  async isProfileCardVisible() {
    return await this.isVisible(this.profileCard);
  }

  // Form Field Methods
  async setFirstName(name) {
    await this.fill(this.firstNameInput, name);
  }

  async getFirstName() {
    return await this.getInputValue(this.firstNameInput);
  }

  async setLastName(name) {
    await this.fill(this.lastNameInput, name);
  }

  async getLastName() {
    return await this.getInputValue(this.lastNameInput);
  }

  async setEmail(email) {
    await this.fill(this.emailInput, email);
  }

  async getEmail() {
    return await this.getInputValue(this.emailInput);
  }

  async setPhone(phone) {
    await this.fill(this.phoneInput, phone);
  }

  async getPhone() {
    return await this.getInputValue(this.phoneInput);
  }

  async setDateOfBirth(dob) {
    await this.fill(this.dateOfBirthInput, dob);
  }

  async getDateOfBirth() {
    return await this.getInputValue(this.dateOfBirthInput);
  }

  async setAddress(address) {
    await this.fill(this.addressInput, address);
  }

  async getAddress() {
    return await this.getInputValue(this.addressInput);
  }

  async setCity(city) {
    await this.fill(this.cityInput, city);
  }

  async getCity() {
    return await this.getInputValue(this.cityInput);
  }

  async setZipCode(zip) {
    await this.fill(this.zipCodeInput, zip);
  }

  async getZipCode() {
    return await this.getInputValue(this.zipCodeInput);
  }

  async setCountry(country) {
    await this.fill(this.countryInput, country);
  }

  async getCountry() {
    return await this.getInputValue(this.countryInput);
  }

  async clickSaveProfile() {
    await this.click(this.saveProfileButton);
    await this.waitForTimeout(500);
  }

  async isSaveButtonEnabled() {
    return await this.isEnabled(this.saveProfileButton);
  }

  async getSuccessMessage() {
    const isVisible = await this.isVisible(this.successMessage);
    if (isVisible) {
      return await this.getText(this.successMessage);
    }
    return null;
  }

  async getErrorMessage() {
    const isVisible = await this.isVisible(this.errorMessage);
    if (isVisible) {
      return await this.getText(this.errorMessage);
    }
    return null;
  }

  // Form validation
  async isEmailFieldValidFormat() {
    const email = await this.getEmail();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  async isPhoneFieldValidFormat() {
    const phone = await this.getPhone();
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phone.length >= 7 && phoneRegex.test(phone);
  }

  async isRequiredFieldFilled(selector) {
    const value = await this.getInputValue(selector);
    return value.trim().length > 0;
  }

  // Menu Navigation
  async clickMenuToggle() {
    await this.click(this.menuToggle);
    await this.page.waitForTimeout(300);
  }

  async clickHomeMenu() {
    await this.click(this.menuHome);
    await this.waitForLoadState('domcontentloaded');
  }

  async clickAppointmentMenu() {
    await this.click(this.menuAppointment);
    await this.waitForLoadState('domcontentloaded');
  }

  async clickHistoryMenu() {
    await this.click(this.menuHistory);
    await this.waitForLoadState('domcontentloaded');
  }

  async clickProfileMenu() {
    await this.click(this.menuProfile);
    await this.waitForLoadState('domcontentloaded');
  }

  async clickLogoutMenu() {
    await this.click(this.menuLogout);
    await this.waitForLoadState('domcontentloaded');
  }

  async clickTabProfile() {
    await this.click(this.tabProfile);
    await this.waitForTimeout(300);
  }

  async clickTabSettings() {
    await this.click(this.tabSettings);
    await this.waitForTimeout(300);
  }

  // Bulk operations
  async fillProfileForm(profileData) {
    if (profileData.firstName) await this.setFirstName(profileData.firstName);
    if (profileData.lastName) await this.setLastName(profileData.lastName);
    if (profileData.email) await this.setEmail(profileData.email);
    if (profileData.phone) await this.setPhone(profileData.phone);
    if (profileData.dateOfBirth) await this.setDateOfBirth(profileData.dateOfBirth);
    if (profileData.address) await this.setAddress(profileData.address);
    if (profileData.city) await this.setCity(profileData.city);
    if (profileData.zipCode) await this.setZipCode(profileData.zipCode);
    if (profileData.country) await this.setCountry(profileData.country);
  }

  async getProfileFormData() {
    return {
      firstName: await this.getFirstName(),
      lastName: await this.getLastName(),
      email: await this.getEmail(),
      phone: await this.getPhone(),
      dateOfBirth: await this.getDateOfBirth(),
      address: await this.getAddress(),
      city: await this.getCity(),
      zipCode: await this.getZipCode(),
      country: await this.getCountry()
    };
  }
}

module.exports = ProfilePage;
