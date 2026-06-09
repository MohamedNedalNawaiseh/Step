const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

class ExcelReportGenerator {
  constructor() {
    this.workbook = new ExcelJS.Workbook();
    this.workbook.creator = 'Playwright Automation';
    this.workbook.created = new Date();
    this.reportDate = new Date().toISOString().split('T')[0];
    this.outputDir = path.join(__dirname, '../../test-results');
  }

  async initialize() {
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }
  }

  async generateTestReport(testResults) {
    await this.initialize();

    // Create Summary Sheet
    this.createSummarySheet(testResults.summary);

    // Create Test Cases Sheet
    this.createTestCasesSheet(testResults.testCases);

    // Create Defects Sheet
    if (testResults.defects && testResults.defects.length > 0) {
      this.createDefectsSheet(testResults.defects);
    }

    // Create Execution Details Sheet
    this.createExecutionSheet(testResults.executions);

    // Save workbook
    const outputPath = path.join(this.outputDir, `CURA_Test_Report_${this.reportDate}.xlsx`);
    await this.workbook.xlsx.writeFile(outputPath);
    console.log(`Excel report generated: ${outputPath}`);
    return outputPath;
  }

  createSummarySheet(summary) {
    const sheet = this.workbook.addWorksheet('Summary');

    // Title
    sheet.mergeCells('A1', 'E1');
    const titleCell = sheet.getCell('A1');
    titleCell.value = 'CURA Healthcare Service - Test Report';
    titleCell.font = { size: 18, bold: true, color: { argb: 'FFFFFF' } };
    titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1F4E79' } };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
    sheet.getRow(1).height = 30;

    // Report Info
    sheet.getCell('A3').value = 'Report Date:';
    sheet.getCell('B3').value = this.reportDate;
    sheet.getCell('A4').value = 'Total Test Cases:';
    sheet.getCell('B4').value = summary.totalTests || 0;
    sheet.getCell('A5').value = 'Executed:';
    sheet.getCell('B5').value = summary.executed || 0;
    sheet.getCell('A6').value = 'Passed:';
    sheet.getCell('B6').value = summary.passed || 0;
    sheet.getCell('B6').font = { color: { argb: '00FF00' } };
    sheet.getCell('A7').value = 'Failed:';
    sheet.getCell('B7').value = summary.failed || 0;
    sheet.getCell('B7').font = { color: { argb: 'FF0000' } };
    sheet.getCell('A8').value = 'Skipped:';
    sheet.getCell('B8').value = summary.skipped || 0;
    sheet.getCell('A9').value = 'Pass Rate:';
    sheet.getCell('B9').value = `${summary.passRate || 0}%`;
    sheet.getCell('B9').font = { bold: true };

    // Category breakdown
    let row = 12;
    sheet.getCell(`A${row}`).value = 'Test Category Breakdown';
    sheet.getCell(`A${row}`).font = { bold: true, size: 12 };
    sheet.mergeCells(`A${row}`, `E${row}`);

    row++;
    const categories = ['Category', 'Total', 'Passed', 'Failed', 'Pass Rate'];
    categories.forEach((cat, idx) => {
      const cell = sheet.getCell(`${String.fromCharCode(65 + idx)}${row}`);
      cell.value = cat;
      cell.font = { bold: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'D9D9D9' } };
    });

    if (summary.categories) {
      Object.entries(summary.categories).forEach(([category, data]) => {
        row++;
        sheet.getCell(`A${row}`).value = category;
        sheet.getCell(`B${row}`).value = data.total || 0;
        sheet.getCell(`C${row}`).value = data.passed || 0;
        sheet.getCell(`D${row}`).value = data.failed || 0;
        sheet.getCell(`E${row}`).value = `${data.passRate || 0}%`;
      });
    }

    // Status breakdown
    row += 2;
    sheet.getCell(`A${row}`).value = 'Status Legend';
    sheet.getCell(`A${row}`).font = { bold: true, size: 12 };

    row++;
    sheet.getCell(`A${row}`).value = 'PASS';
    sheet.getCell(`A${row}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'C6EFCE' } };
    sheet.getCell(`A${row}`).font = { color: { argb: '006100' } };

    row++;
    sheet.getCell(`A${row}`).value = 'FAIL';
    sheet.getCell(`A${row}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC7CE' } };
    sheet.getCell(`A${row}`).font = { color: { argb: '9C0006' } };

    row++;
    sheet.getCell(`A${row}`).value = 'SKIP';
    sheet.getCell(`A${row}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEB9C' } };
    sheet.getCell(`A${row}`).font = { color: { argb: '9C5700' } };

    // Set column widths
    sheet.getColumn(1).width = 20;
    sheet.getColumn(2).width = 15;
    sheet.getColumn(3).width = 15;
    sheet.getColumn(4).width = 15;
    sheet.getColumn(5).width = 15;
  }

  createTestCasesSheet(testCases) {
    const sheet = this.workbook.addWorksheet('Test Cases');

    // Headers
    const headers = [
      'Test ID', 'Test Name', 'Category', 'Priority', 'Status',
      'Module', 'Description', 'Pre-conditions', 'Test Steps', 'Expected Result'
    ];

    headers.forEach((header, idx) => {
      const cell = sheet.getCell(`${String.fromCharCode(65 + idx)}1`);
      cell.value = header;
      cell.font = { bold: true, color: { argb: 'FFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1F4E79' } };
      cell.alignment = { horizontal: 'center', wrapText: true };
    });
    sheet.getRow(1).height = 25;

    // Data rows
    testCases.forEach((tc, rowIdx) => {
      const row = rowIdx + 2;

      sheet.getCell(`A${row}`).value = tc.id || '';
      sheet.getCell(`B${row}`).value = tc.name || '';
      sheet.getCell(`C${row}`).value = tc.category || '';
      sheet.getCell(`D${row}`).value = tc.priority || 'Medium';
      sheet.getCell(`E${row}`).value = tc.status || 'Not Run';

      // Color code status
      const statusCell = sheet.getCell(`E${row}`);
      if (tc.status === 'Pass') {
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'C6EFCE' } };
        statusCell.font = { color: { argb: '006100' } };
      } else if (tc.status === 'Fail') {
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC7CE' } };
        statusCell.font = { color: { argb: '9C0006' } };
      } else if (tc.status === 'Skipped') {
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEB9C' } };
        statusCell.font = { color: { argb: '9C5700' } };
      }

      sheet.getCell(`F${row}`).value = tc.module || '';
      sheet.getCell(`G${row}`).value = tc.description || '';
      sheet.getCell(`H${row}`).value = tc.preconditions || '';
      sheet.getCell(`I${row}`).value = tc.testSteps || '';
      sheet.getCell(`J${row}`).value = tc.expectedResult || '';

      // Apply wrap text to all cells
      for (let i = 0; i < 10; i++) {
        sheet.getCell(`${String.fromCharCode(65 + i)}${row}`).alignment = { wrapText: true };
      }
    });

    // Set column widths
    sheet.getColumn(1).width = 12;
    sheet.getColumn(2).width = 40;
    sheet.getColumn(3).width = 15;
    sheet.getColumn(4).width = 10;
    sheet.getColumn(5).width = 10;
    sheet.getColumn(6).width = 15;
    sheet.getColumn(7).width = 40;
    sheet.getColumn(8).width = 30;
    sheet.getColumn(9).width = 50;
    sheet.getColumn(10).width = 50;

    // Freeze header row
    sheet.views = [{ state: 'frozen', xSplit: 0, ySplit: 1 }];
  }

  createDefectsSheet(defects) {
    const sheet = this.workbook.addWorksheet('Defects');

    const headers = ['Defect ID', 'Test ID', 'Title', 'Severity', 'Priority', 'Status', 'Description', 'Steps to Reproduce', 'Expected', 'Actual', 'Assignee'];

    headers.forEach((header, idx) => {
      const cell = sheet.getCell(`${String.fromCharCode(65 + idx)}1`);
      cell.value = header;
      cell.font = { bold: true, color: { argb: 'FFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'C00000' } };
      cell.alignment = { horizontal: 'center', wrapText: true };
    });
    sheet.getRow(1).height = 25;

    defects.forEach((defect, rowIdx) => {
      const row = rowIdx + 2;

      sheet.getCell(`A${row}`).value = defect.id || `DEF-${rowIdx + 1}`;
      sheet.getCell(`B${row}`).value = defect.testId || '';
      sheet.getCell(`C${row}`).value = defect.title || '';
      sheet.getCell(`D${row}`).value = defect.severity || 'Medium';

      // Color code severity
      const severityCell = sheet.getCell(`D${row}`);
      if (defect.severity === 'Critical') {
        severityCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0000' } };
        severityCell.font = { color: { argb: 'FFFFFF' } };
      } else if (defect.severity === 'High') {
        severityCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC7CE' } };
      } else if (defect.severity === 'Medium') {
        severityCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEB9C' } };
      } else {
        severityCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'C6EFCE' } };
      }

      sheet.getCell(`E${row}`).value = defect.priority || 'Medium';
      sheet.getCell(`F${row}`).value = defect.status || 'Open';
      sheet.getCell(`G${row}`).value = defect.description || '';
      sheet.getCell(`H${row}`).value = defect.stepsToReproduce || '';
      sheet.getCell(`I${row}`).value = defect.expected || '';
      sheet.getCell(`J${row}`).value = defect.actual || '';
      sheet.getCell(`K${row}`).value = defect.assignee || 'Unassigned';

      // Wrap text
      for (let i = 0; i < 11; i++) {
        sheet.getCell(`${String.fromCharCode(65 + i)}${row}`).alignment = { wrapText: true };
      }
    });

    // Set column widths
    sheet.getColumn(1).width = 10;
    sheet.getColumn(2).width = 12;
    sheet.getColumn(3).width = 30;
    sheet.getColumn(4).width = 10;
    sheet.getColumn(5).width = 10;
    sheet.getColumn(6).width = 10;
    sheet.getColumn(7).width = 40;
    sheet.getColumn(8).width = 50;
    sheet.getColumn(9).width = 30;
    sheet.getColumn(10).width = 30;
    sheet.getColumn(11).width = 15;

    sheet.views = [{ state: 'frozen', xSplit: 0, ySplit: 1 }];
  }

  createExecutionSheet(executions) {
    const sheet = this.workbook.addWorksheet('Execution Log');

    const headers = ['Execution ID', 'Test ID', 'Browser', 'Platform', 'Start Time', 'End Time', 'Duration (ms)', 'Status', 'Error Message', 'Screenshot'];

    headers.forEach((header, idx) => {
      const cell = sheet.getCell(`${String.fromCharCode(65 + idx)}1`);
      cell.value = header;
      cell.font = { bold: true, color: { argb: 'FFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: '1F4E79' } };
      cell.alignment = { horizontal: 'center', wrapText: true };
    });
    sheet.getRow(1).height = 25;

    executions.forEach((exec, rowIdx) => {
      const row = rowIdx + 2;

      sheet.getCell(`A${row}`).value = exec.id || `EXEC-${rowIdx + 1}`;
      sheet.getCell(`B${row}`).value = exec.testId || '';
      sheet.getCell(`C${row}`).value = exec.browser || '';
      sheet.getCell(`D${row}`).value = exec.platform || '';
      sheet.getCell(`E${row}`).value = exec.startTime || '';
      sheet.getCell(`F${row}`).value = exec.endTime || '';
      sheet.getCell(`G${row}`).value = exec.duration || 0;
      sheet.getCell(`H${row}`).value = exec.status || '';

      const statusCell = sheet.getCell(`H${row}`);
      if (exec.status === 'Pass') {
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'C6EFCE' } };
        statusCell.font = { color: { argb: '006100' } };
      } else if (exec.status === 'Fail') {
        statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC7CE' } };
        statusCell.font = { color: { argb: '9C0006' } };
      }

      sheet.getCell(`I${row}`).value = exec.errorMessage || '';
      sheet.getCell(`J${row}`).value = exec.screenshot || '';

      for (let i = 0; i < 10; i++) {
        sheet.getCell(`${String.fromCharCode(65 + i)}${row}`).alignment = { wrapText: true };
      }
    });

    // Set column widths
    sheet.getColumn(1).width = 12;
    sheet.getColumn(2).width = 12;
    sheet.getColumn(3).width = 12;
    sheet.getColumn(4).width = 12;
    sheet.getColumn(5).width = 18;
    sheet.getColumn(6).width = 18;
    sheet.getColumn(7).width = 15;
    sheet.getColumn(8).width = 10;
    sheet.getColumn(9).width = 50;
    sheet.getColumn(10).width = 30;

    sheet.views = [{ state: 'frozen', xSplit: 0, ySplit: 1 }];
  }

  // Generate test data for CURA Healthcare Service
  generateTestData() {
    const testCases = [
      // Authentication Tests
      { id: 'TC-AUTH-001', name: 'Login page renders correctly', category: 'Authentication', priority: 'High', status: 'Not Run', module: 'Login', description: 'Verify login page loads with all form elements' },
      { id: 'TC-AUTH-002', name: 'Demo account credentials are pre-filled', category: 'Authentication', priority: 'Medium', status: 'Not Run', module: 'Login', description: 'Verify demo account credentials appear in form' },
      { id: 'TC-AUTH-003', name: 'Login with valid credentials succeeds', category: 'Authentication', priority: 'High', status: 'Not Run', module: 'Login', description: 'Verify successful login redirects to appointment page' },
      { id: 'TC-AUTH-004', name: 'Login with invalid credentials shows error', category: 'Authentication', priority: 'High', status: 'Not Run', module: 'Login', description: 'Verify error message appears for invalid login' },
      { id: 'TC-AUTH-005', name: 'Logout redirects to login page', category: 'Authentication', priority: 'High', status: 'Not Run', module: 'Login', description: 'Verify logout successfully redirects to login' },
      { id: 'TC-AUTH-006', name: 'Session persists across page refresh', category: 'Authentication', priority: 'Medium', status: 'Not Run', module: 'Login', description: 'Verify logged in state persists after refresh' },

      // Appointment Tests
      { id: 'TC-APT-001', name: 'Appointment page renders all form elements', category: 'Appointment', priority: 'High', status: 'Not Run', module: 'Appointment', description: 'Verify all form fields are present' },
      { id: 'TC-APT-002', name: 'Facility dropdown contains all options', category: 'Appointment', priority: 'Medium', status: 'Not Run', module: 'Appointment', description: 'Verify all 5 facilities are available' },
      { id: 'TC-APT-003', name: 'Healthcare program radio buttons work', category: 'Appointment', priority: 'High', status: 'Not Run', module: 'Appointment', description: 'Verify radio buttons are mutually exclusive' },
      { id: 'TC-APT-004', name: 'Book appointment with all fields filled', category: 'Appointment', priority: 'High', status: 'Not Run', module: 'Appointment', description: 'Verify complete booking flow' },
      { id: 'TC-APT-005', name: 'Book appointment with minimum required fields', category: 'Appointment', priority: 'High', status: 'Not Run', module: 'Appointment', description: 'Verify booking with only required fields' },
      { id: 'TC-APT-006', name: 'Book appointment for each facility', category: 'Appointment', priority: 'Medium', status: 'Not Run', module: 'Appointment', description: 'Verify all facilities can be selected' },
      { id: 'TC-APT-007', name: 'Confirmation page displays all details', category: 'Appointment', priority: 'High', status: 'Not Run', module: 'Appointment', description: 'Verify booking summary is correct' },
      { id: 'TC-APT-008', name: 'Booked appointment appears in history', category: 'Appointment', priority: 'High', status: 'Not Run', module: 'Appointment', description: 'Verify booking is saved to history' },

      // Navigation Tests
      { id: 'TC-NAV-001', name: 'Home page loads correctly', category: 'Navigation', priority: 'High', status: 'Not Run', module: 'Navigation', description: 'Verify home page renders with correct content' },
      { id: 'TC-NAV-002', name: 'Menu navigation works when logged out', category: 'Navigation', priority: 'Medium', status: 'Not Run', module: 'Navigation', description: 'Verify menu shows Home and Login' },
      { id: 'TC-NAV-003', name: 'Menu navigation works when logged in', category: 'Navigation', priority: 'High', status: 'Not Run', module: 'Navigation', description: 'Verify menu shows all options when logged in' },
      { id: 'TC-NAV-004', name: 'Direct access to protected pages requires login', category: 'Navigation', priority: 'High', status: 'Not Run', module: 'Navigation', description: 'Verify auth redirect for protected pages' },
      { id: 'TC-NAV-005', name: 'Navigate through all pages logged in', category: 'Navigation', priority: 'Medium', status: 'Not Run', module: 'Navigation', description: 'Verify complete navigation flow' },

      // UI/UX Tests
      { id: 'TC-UI-001', name: 'Homepage renders on desktop', category: 'UI/UX', priority: 'Medium', status: 'Not Run', module: 'UI/UX', description: 'Verify responsive layout at 1280x720' },
      { id: 'TC-UI-002', name: 'Homepage renders on tablet', category: 'UI/UX', priority: 'Medium', status: 'Not Run', module: 'UI/UX', description: 'Verify responsive layout at 768x1024' },
      { id: 'TC-UI-003', name: 'Homepage renders on mobile', category: 'UI/UX', priority: 'Medium', status: 'Not Run', module: 'UI/UX', description: 'Verify responsive layout at 375x812' },
      { id: 'TC-UI-004', name: 'Invalid login shows error message', category: 'UI/UX', priority: 'High', status: 'Not Run', module: 'UI/UX', description: 'Verify error state is clearly visible' },

      // Accessibility Tests
      { id: 'TC-A11Y-001', name: 'Login page has no critical accessibility violations', category: 'Accessibility', priority: 'High', status: 'Not Run', module: 'Accessibility', description: 'Run axe-core scan on login page' },
      { id: 'TC-A11Y-002', name: 'Login form has proper label associations', category: 'Accessibility', priority: 'High', status: 'Not Run', module: 'Accessibility', description: 'Verify all form fields have labels' },
      { id: 'TC-A11Y-003', name: 'Home page has no critical accessibility violations', category: 'Accessibility', priority: 'High', status: 'Not Run', module: 'Accessibility', description: 'Run axe-core scan on home page' },
      { id: 'TC-A11Y-004', name: 'Appointment page has no critical violations', category: 'Accessibility', priority: 'High', status: 'Not Run', module: 'Accessibility', description: 'Run axe-core scan on appointment page' },
      { id: 'TC-A11Y-005', name: 'Page language is set', category: 'Accessibility', priority: 'Medium', status: 'Not Run', module: 'Accessibility', description: 'Verify html lang attribute is present' },
    ];

    const summary = {
      totalTests: testCases.length,
      executed: 0,
      passed: 0,
      failed: 0,
      skipped: 0,
      passRate: 0,
      categories: {
        'Authentication': { total: 6, passed: 0, failed: 0, passRate: 0 },
        'Appointment': { total: 8, passed: 0, failed: 0, passRate: 0 },
        'Navigation': { total: 5, passed: 0, failed: 0, passRate: 0 },
        'UI/UX': { total: 4, passed: 0, failed: 0, passRate: 0 },
        'Accessibility': { total: 5, passed: 0, failed: 0, passRate: 0 },
      }
    };

    return { testCases, summary, defects: [], executions: [] };
  }
}

// Main execution
async function main() {
  const generator = new ExcelReportGenerator();
  const testData = generator.generateTestData();
  const reportPath = await generator.generateTestReport(testData);
  console.log(`Report generated at: ${reportPath}`);
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = ExcelReportGenerator;
