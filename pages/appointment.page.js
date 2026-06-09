const { expect } = require('@playwright/test');
const BasePage = require('./base.page');

class AppointmentPage extends BasePage {
  constructor(page) {
    super(page);
    this.path = '/appointment.php';

    // Facility Selection
    this.facilityDropdown = '#combo_facility';
    this.facilityOptionHongkong = 'option[value="Hongkong CURA Healthcare Center"]';
    this.facilityOptionSeoul = 'option[value="Seoul CURA Healthcare Center"]';
    this.facilityOptionTokyo = 'option[value="Tokyo CURA Healthcare Center"]';
    this.facilityOptionParis = 'option[value="Paris CURA Healthcare Center"]';
    this.facilityOptionLondon = 'option[value="London CURA Healthcare Center"]';

    // Apply for hospital readmission
    this.hospitalReadmissionCheckbox = '#chk_hospotalization';
    this.hospitalReadmissionLabel = 'label[for="chk_hospotalization"]';

    // Healthcare Program
    this.medicaidRadio = '#radio_program_medicaid';
    this.medicareRadio = '#radio_program_medicare';
    this.noneRadio = '#radio_program_none';
    this.healthcareProgramLabel = 'p';

    // Visit Date
    this.visitDateInput = '#txt_visit_date';

    // Comment/Notes
    this.commentTextarea = '#txt_comment';
    this.commentPlaceholder = 'textarea[placeholder="Comment"]';

    // Form Actions
    this.bookAppointmentButton = '#btn-book-appointment';
    this.goToHomepageButton = 'a[href="home.php"]';

    // Confirmation Page Elements
    this.confirmationSection = '.panel';
    this.confirmationHeading = '.panel-heading';
    this.confirmationTitle = '.panel-title';
    this.facilityConfirmation = 'p:nth-child(1)';
    this.readmissionConfirmation = 'p:nth-child(2)';
    this.programConfirmation = 'p:nth-child(3)';
    this.dateConfirmation = 'p:nth-child(4)';
    this.commentConfirmation = 'p:nth-child(5)';

    // Navigation Menu
    this.menuToggle = '.navbar-toggle';
    this.menuHome = 'a[href="home.php"]';
    this.menuAppointment = 'a[href="appointment.php"]';
    this.menuHistory = 'a[href="history.php"]';
    this.menuProfile = 'a[href="profile.php#profile"]';
    this.menuLogout = 'a[href="authenticate.php?Logout"]';

    // Validation Messages
    this.dateValidationError = 'label.text-danger';
  }

  async navigateToAppointment() {
    await this.navigate(this.path);
    await this.waitForLoadState('domcontentloaded');
  }

  async selectFacility(facilityName) {
    const facilityMap = {
      'Hongkong': 'Hongkong CURA Healthcare Center',
      'Seoul': 'Seoul CURA Healthcare Center',
      'Tokyo': 'Tokyo CURA Healthcare Center',
      'Paris': 'Paris CURA Healthcare Center',
      'London': 'London CURA Healthcare Center'
    };

    const value = facilityMap[facilityName] || facilityName;
    await this.selectOption(this.facilityDropdown, { label: value });
  }

  async getSelectedFacility() {
    const selectedOption = await this.page.$eval(this.facilityDropdown, el => el.options[el.selectedIndex].text);
    return selectedOption;
  }

  async applyHospitalReadmission(apply = true) {
    if (apply) {
      await this.check(this.hospitalReadmissionCheckbox);
    } else {
      await this.uncheck(this.hospitalReadmissionCheckbox);
    }
  }

  async isHospitalReadmissionChecked() {
    return await this.isChecked(this.hospitalReadmissionCheckbox);
  }

  async selectHealthcareProgram(program) {
    const programMap = {
      'medicaid': this.medicaidRadio,
      'medicare': this.medicareRadio,
      'none': this.noneRadio
    };

    const selector = programMap[program.toLowerCase()];
    if (selector) {
      await this.click(selector);
    }
  }

  async getSelectedHealthcareProgram() {
    const medicaidChecked = await this.isChecked(this.medicaidRadio);
    const medicareChecked = await this.isChecked(this.medicareRadio);
    const noneChecked = await this.isChecked(this.noneRadio);

    if (medicaidChecked) return 'Medicaid';
    if (medicareChecked) return 'Medicare';
    if (noneChecked) return 'None';
    return null;
  }

  async setVisitDate(date) {
    await this.fill(this.visitDateInput, date);
  }

  async getVisitDate() {
    return await this.getInputValue(this.visitDateInput);
  }

  async clearVisitDate() {
    await this.fill(this.visitDateInput, '');
  }

  async setComment(comment) {
    await this.fill(this.commentTextarea, comment);
  }

  async getComment() {
    return await this.getInputValue(this.commentTextarea);
  }

  async clearComment() {
    await this.fill(this.commentTextarea, '');
  }

  async bookAppointment() {
    await this.click(this.bookAppointmentButton);
    await this.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(500);
  }

  async isBookAppointmentButtonEnabled() {
    return await this.isEnabled(this.bookAppointmentButton);
  }

  async clickBookAppointmentButton() {
    await this.click(this.bookAppointmentButton);
  }

  async clickGoToHomepage() {
    await this.click(this.goToHomepageButton);
    await this.waitForLoadState('domcontentloaded');
  }

  // Confirmation Page Methods
  async getConfirmationFacility() {
    await this.waitForSelector(this.facilityConfirmation);
    const text = await this.getText(this.facilityConfirmation);
    return text.replace('Facility:', '').trim();
  }

  async getConfirmationReadmission() {
    await this.waitForSelector(this.readmissionConfirmation);
    const text = await this.getText(this.readmissionConfirmation);
    return text.replace('Apply for hospital readmission:', '').trim();
  }

  async getConfirmationProgram() {
    await this.waitForSelector(this.programConfirmation);
    const text = await this.getText(this.programConfirmation);
    return text.replace('Healthcare Program:', '').trim();
  }

  async getConfirmationDate() {
    await this.waitForSelector(this.dateConfirmation);
    const text = await this.getText(this.dateConfirmation);
    return text.replace('Visit Date:', '').trim();
  }

  async getConfirmationComment() {
    await this.waitForSelector(this.commentConfirmation);
    const text = await this.getText(this.commentConfirmation);
    return text.replace('Comment:', '').trim();
  }

  async isConfirmationPageDisplayed() {
    return await this.isVisible(this.confirmationSection);
  }

  async isConfirmationHeadingVisible() {
    return await this.isVisible(this.confirmationHeading);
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

  async isAppointmentPageDisplayed() {
    return await this.isVisible(this.bookAppointmentButton);
  }

  async getDateValidationMessage() {
    const isVisible = await this.isVisible(this.dateValidationError);
    if (isVisible) {
      return await this.getText(this.dateValidationError);
    }
    return null;
  }

  // Form validation helpers
  async isFacilityDropdownVisible() {
    return await this.isVisible(this.facilityDropdown);
  }

  async isDateInputVisible() {
    return await this.isVisible(this.visitDateInput);
  }

  async isCommentTextareaVisible() {
    return await this.isVisible(this.commentTextarea);
  }

  async isHospitalReadmissionCheckboxVisible() {
    return await this.isVisible(this.hospitalReadmissionCheckbox);
  }

  async areAllRadioButtonsVisible() {
    const medicaid = await this.isVisible(this.medicaidRadio);
    const medicare = await this.isVisible(this.medicareRadio);
    const none = await this.isVisible(this.noneRadio);
    return medicaid && medicare && none;
  }
}

module.exports = AppointmentPage;
