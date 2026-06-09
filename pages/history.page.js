const { expect } = require('@playwright/test');
const BasePage = require('./base.page');

class HistoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.path = '/history.php';

    // Page Elements
    this.pageHeading = 'h2';
    this.pageSubtitle = 'p.lead';

    // Appointment Table
    this.appointmentTable = '.table';
    this.tableHeaders = 'thead th';
    this.tableRows = 'tbody tr';
    this.tableColumns = 'tbody tr td';
    this.noAppointmentsMessage = 'p:has-text("No appointment")';

    // Table Column Headers
    this.colFacility = 'thead th:nth-child(1)';
    this.colReadmission = 'thead th:nth-child(2)';
    this.colProgram = 'thead th:nth-child(3)';
    this.colDate = 'thead th:nth-child(4)';
    this.colComment = 'thead th:nth-child(5)';

    // Navigation Menu
    this.menuToggle = '.navbar-toggle';
    this.menuHome = 'a[href="home.php"]';
    this.menuAppointment = 'a[href="appointment.php"]';
    this.menuHistory = 'a[href="history.php"]';
    this.menuProfile = 'a[href="profile.php#profile"]';
    this.menuLogout = 'a[href="authenticate.php?Logout"]';

    // Footer
    this.footerCopyright = 'footer p:last-child';
  }

  async navigateToHistory() {
    await this.navigate(this.path);
    await this.waitForLoadState('domcontentloaded');
  }

  async getPageHeading() {
    return await this.getText(this.pageHeading);
  }

  async getPageSubtitle() {
    return await this.getText(this.pageSubtitle);
  }

  async isAppointmentTableVisible() {
    return await this.isVisible(this.appointmentTable);
  }

  async isNoAppointmentsMessageVisible() {
    return await this.isVisible(this.noAppointmentsMessage);
  }

  async getTableHeaders() {
    return await this.getAllTexts(this.tableHeaders);
  }

  async getAppointmentCount() {
    const rows = await this.page.locator(this.tableRows).all();
    return rows.length;
  }

  async getFirstAppointmentDetails() {
    const firstRow = this.page.locator('tbody tr:first-child');
    const cells = await firstRow.locator('td').allTextContents();
    return {
      facility: cells[0],
      readmission: cells[1],
      program: cells[2],
      date: cells[3],
      comment: cells[4]
    };
  }

  async getAppointmentByIndex(index) {
    const row = this.page.locator(`tbody tr:nth-child(${index + 1})`);
    const cells = await row.locator('td').allTextContents();
    return {
      facility: cells[0],
      readmission: cells[1],
      program: cells[2],
      date: cells[3],
      comment: cells[4]
    };
  }

  async getAllAppointments() {
    const appointments = [];
    const rows = await this.page.locator(this.tableRows).all();

    for (const row of rows) {
      const cells = await row.locator('td').allTextContents();
      appointments.push({
        facility: cells[0],
        readmission: cells[1],
        program: cells[2],
        date: cells[3],
        comment: cells[4]
      });
    }

    return appointments;
  }

  async isAppointmentInHistory(facility, date) {
    const appointments = await this.getAllAppointments();
    return appointments.some(apt =>
      apt.facility.includes(facility) && apt.date.includes(date)
    );
  }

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

  async scrollToTable() {
    await this.scrollTo(this.appointmentTable);
  }

  async getFooterCopyrightText() {
    return await this.getText(this.footerCopyright);
  }
}

module.exports = HistoryPage;
