const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const AppointmentPage = require('../pages/appointment.page');
const HistoryPage = require('../pages/history.page');
const { TEST_DATA, helpers } = require('./helpers/test.data');

test.describe('Appointment Booking Tests - CURA Healthcare Service', () => {

  let loginPage;
  let appointmentPage;
  let historyPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    appointmentPage = new AppointmentPage(page);
    historyPage = new HistoryPage(page);

    // Login before each appointment test
    await loginPage.navigateToLogin();
    await loginPage.loginWithDemoAccount();
    await page.waitForURL(/appointment\.php/, { timeout: 10000 });
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  // ==================== APPOINTMENT FORM ELEMENTS TESTS ====================

  test('@smoke @appointment TC-APT-001 - Appointment page renders all form elements', async () => {
    // Verify all form elements are present
    await expect(appointmentPage.facilityDropdown).toBeVisible();
    await expect(appointmentPage.hospitalReadmissionCheckbox).toBeVisible();
    await expect(appointmentPage.medicaidRadio).toBeVisible();
    await expect(appointmentPage.medicareRadio).toBeVisible();
    await expect(appointmentPage.noneRadio).toBeVisible();
    await expect(appointmentPage.visitDateInput).toBeVisible();
    await expect(appointmentPage.commentTextarea).toBeVisible();
    await expect(appointmentPage.bookAppointmentButton).toBeVisible();
  });

  test('@regression @appointment TC-APT-002 - Facility dropdown contains all options', async () => {
    await appointmentPage.waitForSelector(appointmentPage.facilityDropdown);

    const options = await appointmentPage.page.locator('#combo_facility option').allTextContents();

    expect(options).toContain('Hongkong CURA Healthcare Center');
    expect(options).toContain('Seoul CURA Healthcare Center');
    expect(options).toContain('Tokyo CURA Healthcare Center');
    expect(options).toContain('Paris CURA Healthcare Center');
    expect(options).toContain('London CURA Healthcare Center');
  });

  test('@regression @appointment TC-APT-003 - Healthcare program radio buttons are mutually exclusive', async () => {
    // Select Medicaid
    await appointmentPage.click(appointmentPage.medicaidRadio);
    expect(await appointmentPage.isChecked(appointmentPage.medicaidRadio)).toBeTruthy();
    expect(await appointmentPage.isChecked(appointmentPage.medicareRadio)).toBeFalsy();
    expect(await appointmentPage.isChecked(appointmentPage.noneRadio)).toBeFalsy();

    // Select Medicare
    await appointmentPage.click(appointmentPage.medicareRadio);
    expect(await appointmentPage.isChecked(appointmentPage.medicaidRadio)).toBeFalsy();
    expect(await appointmentPage.isChecked(appointmentPage.medicareRadio)).toBeTruthy();
    expect(await appointmentPage.isChecked(appointmentPage.noneRadio)).toBeFalsy();

    // Select None
    await appointmentPage.click(appointmentPage.noneRadio);
    expect(await appointmentPage.isChecked(appointmentPage.medicaidRadio)).toBeFalsy();
    expect(await appointmentPage.isChecked(appointmentPage.medicareRadio)).toBeFalsy();
    expect(await appointmentPage.isChecked(appointmentPage.noneRadio)).toBeTruthy();
  });

  test('@regression @appointment TC-APT-004 - Hospital readmission checkbox can be checked/unchecked', async () => {
    // Check the checkbox
    await appointmentPage.applyHospitalReadmission(true);
    expect(await appointmentPage.isHospitalReadmissionChecked()).toBeTruthy();

    // Uncheck the checkbox
    await appointmentPage.applyHospitalReadmission(false);
    expect(await appointmentPage.isHospitalReadmissionChecked()).toBeFalsy();
  });

  test('@regression @appointment TC-APT-005 - Comment textarea accepts long text', async () => {
    const longComment = 'A'.repeat(500);
    await appointmentPage.setComment(longComment);

    const commentValue = await appointmentPage.getComment();
    expect(commentValue).toBe(longComment);
  });

  test('@regression @appointment TC-APT-006 - Comment textarea accepts special characters', async () => {
    const specialComment = 'Test @#$%^&*()!<>?/|\\{}[]';
    await appointmentPage.setComment(specialComment);

    const commentValue = await appointmentPage.getComment();
    expect(commentValue).toBe(specialComment);
  });

  test('@regression @appointment TC-APT-007 - Comment textarea accepts multiline text', async () => {
    const multilineComment = 'Line 1\nLine 2\nLine 3';
    await appointmentPage.setComment(multilineComment);

    const commentValue = await appointmentPage.getComment();
    expect(commentValue).toBe(multilineComment);
  });

  // ==================== APPOINTMENT BOOKING TESTS ====================

  test('@smoke @appointment TC-APT-008 - Book appointment with all fields filled', async ({ page }) => {
    // Fill all form fields
    await appointmentPage.selectFacility('Hongkong');
    await appointmentPage.applyHospitalReadmission(true);
    await appointmentPage.selectHealthcareProgram('Medicaid');
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.setComment(TEST_DATA.appointment.validComment);

    // Book appointment
    await appointmentPage.bookAppointment();

    // Verify confirmation page
    await expect(page).toHaveURL(/appointment\.php#summary/);

    // Verify details on confirmation page
    expect(await appointmentPage.getConfirmationFacility()).toContain('Hongkong');
    expect(await appointmentPage.getConfirmationProgram()).toBe('Medicaid');
    expect(await appointmentPage.getConfirmationDate()).toBe(TEST_DATA.appointment.validDate);
    expect(await appointmentPage.getConfirmationComment()).toBe(TEST_DATA.appointment.validComment);
  });

  test('@smoke @appointment TC-APT-009 - Book appointment with minimum required fields', async ({ page }) => {
    // Only fill required fields
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);

    // Book appointment
    await appointmentPage.bookAppointment();

    // Verify confirmation page
    await expect(page).toHaveURL(/appointment\.php#summary/);
    expect(await appointmentPage.isConfirmationPageDisplayed()).toBeTruthy();
  });

  test('@smoke @appointment TC-APT-010 - Book appointment for each facility', async ({ page }) => {
    const facilities = ['Hongkong', 'Seoul', 'Tokyo', 'Paris', 'London'];

    for (const facility of facilities) {
      // Navigate to appointment page
      await appointmentPage.navigateToAppointment();

      // Select facility and date
      await appointmentPage.selectFacility(facility);
      await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);

      // Book appointment
      await appointmentPage.bookAppointment();

      // Verify confirmation
      await expect(page).toHaveURL(/appointment\.php#summary/);
      expect(await appointmentPage.getConfirmationFacility()).toContain(facility);
    }
  });

  test('@smoke @appointment TC-APT-011 - Book appointment with Medicaid program', async ({ page }) => {
    await appointmentPage.selectHealthcareProgram('Medicaid');
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);
    expect(await appointmentPage.getConfirmationProgram()).toBe('Medicaid');
  });

  test('@smoke @appointment TC-APT-012 - Book appointment with Medicare program', async ({ page }) => {
    await appointmentPage.selectHealthcareProgram('Medicare');
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);
    expect(await appointmentPage.getConfirmationProgram()).toBe('Medicare');
  });

  test('@smoke @appointment TC-APT-013 - Book appointment without healthcare program', async ({ page }) => {
    await appointmentPage.selectHealthcareProgram('None');
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);
    expect(await appointmentPage.getConfirmationProgram()).toBe('None');
  });

  test('@smoke @appointment TC-APT-014 - Book appointment with hospital readmission', async ({ page }) => {
    await appointmentPage.applyHospitalReadmission(true);
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);
    expect(await appointmentPage.getConfirmationReadmission()).toBe('Yes');
  });

  test('@smoke @appointment TC-APT-015 - Book appointment without hospital readmission', async ({ page }) => {
    await appointmentPage.applyHospitalReadmission(false);
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);
    expect(await appointmentPage.getConfirmationReadmission()).toBe('No');
  });

  // ==================== BOOKING CONFIRMATION TESTS ====================

  test('@smoke @appointment TC-APT-016 - Confirmation page displays all booking details', async ({ page }) => {
    const testData = {
      facility: 'Tokyo',
      readmission: true,
      program: 'Medicare',
      date: '15/06/2026',
      comment: 'Follow-up consultation'
    };

    await appointmentPage.selectFacility(testData.facility);
    await appointmentPage.applyHospitalReadmission(testData.readmission);
    await appointmentPage.selectHealthcareProgram(testData.program);
    await appointmentPage.setVisitDate(testData.date);
    await appointmentPage.setComment(testData.comment);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);

    // Verify all details
    expect(await appointmentPage.getConfirmationFacility()).toContain(testData.facility);
    expect(await appointmentPage.getConfirmationReadmission()).toBe('Yes');
    expect(await appointmentPage.getConfirmationProgram()).toBe(testData.program);
    expect(await appointmentPage.getConfirmationDate()).toBe(testData.date);
    expect(await appointmentPage.getConfirmationComment()).toBe(testData.comment);
  });

  test('@regression @appointment TC-APT-017 - Confirmation page shows "No" for empty comment', async ({ page }) => {
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);
    const comment = await appointmentPage.getConfirmationComment();
    expect(comment.trim()).toBe('');
  });

  // ==================== BOOKING WITH HOME NAVIGATION TESTS ====================

  test('@smoke @appointment TC-APT-018 - Navigate to home after booking', async ({ page }) => {
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.bookAppointment();
    await expect(page).toHaveURL(/appointment\.php#summary/);

    await appointmentPage.clickGoToHomepage();
    await expect(page).toHaveURL(/home\.php/);
  });

  test('@smoke @appointment TC-APT-019 - Navigate to history after booking', async ({ page }) => {
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.bookAppointment();
    await expect(page).toHaveURL(/appointment\.php#summary/);

    await appointmentPage.clickMenuToggle();
    await appointmentPage.clickHistoryMenu();
    await expect(page).toHaveURL(/history\.php/);
  });

  // ==================== BOOKING VALIDATION TESTS ====================

  test('@regression @appointment TC-APT-020 - Cannot book appointment without date', async ({ page }) => {
    await appointmentPage.clearVisitDate();
    await appointmentPage.clickBookAppointmentButton();

    // Should stay on appointment page
    await expect(page).toHaveURL(/appointment\.php/);
    const currentUrl = await appointmentPage.getCurrentUrl();
    expect(currentUrl).not.toContain('#summary');
  });

  test('@regression @appointment TC-APT-021 - Form retains values after failed booking', async ({ page }) => {
    // Fill all fields
    await appointmentPage.selectFacility('Seoul');
    await appointmentPage.applyHospitalReadmission(true);
    await appointmentPage.selectHealthcareProgram('Medicaid');
    await appointmentPage.setComment('Test comment');
    // Leave date empty

    await appointmentPage.bookAppointment();

    // Check values are retained
    const selectedFacility = await appointmentPage.getSelectedFacility();
    expect(selectedFacility).toContain('Seoul');
    expect(await appointmentPage.isHospitalReadmissionChecked()).toBeTruthy();
    expect(await appointmentPage.getComment()).toBe('Test comment');
  });

  // ==================== REPEATED BOOKING TESTS ====================

  test('@regression @appointment TC-APT-022 - Book multiple appointments sequentially', async ({ page }) => {
    const dates = ['10/06/2026', '15/06/2026', '20/06/2026'];

    for (let i = 0; i < dates.length; i++) {
      await appointmentPage.navigateToAppointment();
      await appointmentPage.selectFacility('Hongkong');
      await appointmentPage.setVisitDate(dates[i]);
      await appointmentPage.bookAppointment();

      await expect(page).toHaveURL(/appointment\.php#summary/);
    }

    // Check history shows all appointments
    await appointmentPage.clickMenuToggle();
    await appointmentPage.clickHistoryMenu();

    const appointmentCount = await historyPage.getAppointmentCount();
    expect(appointmentCount).toBeGreaterThanOrEqual(3);
  });

  // ==================== BOOKING WITH SPECIAL CHARACTERS TESTS ====================

  test('@regression @appointment TC-APT-023 - Book appointment with Arabic comment', async ({ page }) => {
    const arabicComment = 'حجز موعد للفحص';
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.setComment(arabicComment);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);
    expect(await appointmentPage.getConfirmationComment()).toBe(arabicComment);
  });

  test('@regression @appointment TC-APT-024 - Book appointment with emoji in comment', async ({ page }) => {
    const emojiComment = 'Appointment for checkup ✅🎉';
    await appointmentPage.setVisitDate(TEST_DATA.appointment.validDate);
    await appointmentPage.setComment(emojiComment);
    await appointmentPage.bookAppointment();

    await expect(page).toHaveURL(/appointment\.php#summary/);
    expect(await appointmentPage.getConfirmationComment()).toBe(emojiComment);
  });

  // ==================== HISTORY PAGE TESTS ====================

  test('@smoke @appointment TC-APT-025 - Booked appointment appears in history', async ({ page }) => {
    // Book an appointment
    await appointmentPage.setVisitDate('25/06/2026');
    await appointmentPage.bookAppointment();
    await expect(page).toHaveURL(/appointment\.php#summary/);

    // Go to history
    await appointmentPage.clickMenuToggle();
    await appointmentPage.clickHistoryMenu();
    await expect(page).toHaveURL(/history\.php/);

    // Verify appointment is in history
    const isInHistory = await historyPage.isAppointmentInHistory('Hongkong', '25/06/2026');
    expect(isInHistory).toBeTruthy();
  });

  test('@regression @appointment TC-APT-026 - History table displays all columns', async () => {
    await appointmentPage.navigateToAppointment();
    await appointmentPage.clickMenuToggle();
    await appointmentPage.clickHistoryMenu();
    await expect(page).toHaveURL(/history\.php/);

    const headers = await historyPage.getTableHeaders();
    expect(headers).toContain('Facility');
    expect(headers).toContain('Apply for hospital readmission');
    expect(headers).toContain('Healthcare Program');
    expect(headers).toContain('Visit Date');
    expect(headers).toContain('Comment');
  });

  test('@regression @appointment TC-APT-027 - History page shows multiple appointments correctly', async () => {
    // Book multiple appointments
    for (let i = 0; i < 3; i++) {
      await appointmentPage.navigateToAppointment();
      await appointmentPage.setVisitDate(`${10 + i * 5}/06/2026`);
      await appointmentPage.bookAppointment();
      await expect(page).toHaveURL(/appointment\.php#summary/);
    }

    // Go to history
    await appointmentPage.clickMenuToggle();
    await appointmentPage.clickHistoryMenu();

    const appointments = await historyPage.getAllAppointments();
    expect(appointments.length).toBeGreaterThanOrEqual(3);
  });
});
