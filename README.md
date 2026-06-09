# CURA Healthcare Service - Playwright Test Suite

Comprehensive Playwright automation test suite with POM (Page Object Model) structure for CURA Healthcare Service clinic reservation system.

## Test Coverage

### Test Categories

| Category | Description | Test Count |
|----------|-------------|------------|
| **Authentication** | Login, logout, session management | 6 tests |
| **Appointment** | Booking flow, confirmation, history | 8 tests |
| **Navigation** | Menu navigation, page routing, protected pages | 5 tests |
| **UI/UX** | Responsive design, visual elements, interactions | 4 tests |
| **Accessibility** | WCAG 2.1 AA compliance, axe-core audits | 5 tests |

**Total: 28 test cases**

## Project Structure

```
step/
├── package.json                 # NPM dependencies and scripts
├── playwright.config.js        # Playwright configuration
├── README.md                   # This file
├── pages/                      # Page Object Model
│   ├── base.page.js           # Base page class
│   ├── login.page.js          # Login page object
│   ├── home.page.js           # Home page object
│   ├── appointment.page.js     # Appointment page object
│   ├── history.page.js        # History page object
│   └── profile.page.js        # Profile page object
└── tests/
    ├── auth.spec.js           # Authentication tests
    ├── appointment.spec.js    # Appointment booking tests
    ├── navigation.spec.js    # Navigation tests
    ├── ui-ux.spec.js         # UI/UX tests
    ├── accessibility.spec.js # Accessibility tests
    └── helpers/
        ├── test.data.js       # Test data and utilities
        └── excel.report.js    # Excel report generator
```

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation

```bash
# Navigate to project directory
cd step

# Install dependencies
npm install

# Install Playwright browsers (if not already installed)
npx playwright install
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests with UI Mode (recommended for debugging)
```bash
npm run test:ui
```

### Run Tests in Headed Mode (see browser)
```bash
npm run test:headed
```

### Run Specific Test Categories

```bash
# Smoke tests only
npm run test:smoke

# Regression tests only
npm run test:regression

# Authentication tests only
npm run test:auth

# Appointment tests only
npm run test:appointment
```

### Run on Specific Browsers

```bash
# Run on Chromium only
npx playwright test --project=chromium

# Run on Firefox only
npx playwright test --project=firefox

# Run on WebKit only
npx playwright test --project=webkit
```

### Run Mobile Tests

```bash
# Chrome Mobile
npx playwright test --project="Mobile Chrome"

# Safari Mobile
npx playwright test --project="Mobile Safari"
```

## Test Tags

Tests are tagged for selective execution:

| Tag | Description |
|-----|-------------|
| `@smoke` | Critical smoke tests |
| `@regression` | Full regression tests |
| `@auth` | Authentication tests |
| `@appointment` | Appointment tests |
| `@navigation` | Navigation tests |
| `@ui` | UI/UX tests |
| `@accessibility` | Accessibility tests |
| `@axe` | axe-core accessibility scans |
| `@responsive` | Responsive design tests |
| `@cross-browser` | Cross-browser tests |

## Viewing Test Reports

### HTML Report
```bash
npm run report
# Opens: test-results/reports/html/index.html
```

### JSON Report
Results saved to: `test-results/reports/results.json`

### Excel Report
```bash
node tests/helpers/excel.report.js
# Generates: test-results/CURA_Test_Report_YYYY-MM-DD.xlsx
```

## Kimi WebBridge Integration

This test suite can integrate with Kimi WebBridge for browser automation:

```bash
# Check Kimi WebBridge status
npm run kimi:status

# Kimi WebBridge must be running with Chrome extension connected
# Daemon runs at: http://127.0.0.1:10086
```

## Test Execution Flow

### Authentication Flow
1. Navigate to login page
2. Verify page elements
3. Login with demo account (John Doe / ThisIsNotAPassword)
4. Verify redirect to appointment page
5. Test logout functionality

### Appointment Booking Flow
1. Login with demo account
2. Navigate to appointment page
3. Select facility (Hongkong/Seoul/Tokyo/Paris/London)
4. Toggle hospital readmission checkbox
5. Select healthcare program (Medicaid/Medicare/None)
6. Enter visit date
7. Add optional comment
8. Click Book Appointment
9. Verify confirmation page details
10. Navigate to history to verify booking

## Key Test Scenarios

### Login Tests
- [x] Valid login with demo account
- [x] Invalid login with wrong credentials
- [x] Empty username/password validation
- [x] Session persistence across refresh
- [x] Logout functionality
- [x] Protected page access without login

### Appointment Tests
- [x] Complete booking with all fields
- [x] Booking with minimum required fields
- [x] All facility options
- [x] Healthcare program selection
- [x] Hospital readmission toggle
- [x] Comment with special characters
- [x] Confirmation page verification
- [x] History page verification

### Navigation Tests
- [x] Menu visibility logged in/out
- [x] All page navigation paths
- [x] Direct URL access control
- [x] Back/forward button behavior
- [x] Page reload behavior

### Accessibility Tests
- [x] axe-core scan on all pages
- [x] Form label associations
- [x] Keyboard navigation
- [x] Color contrast
- [x] Focus indicators

## Troubleshooting

### Tests failing due to network issues
```bash
# Increase timeout in playwright.config.js
timeout: 60000
```

### Browser not launching
```bash
# Reinstall browsers
npx playwright install --force
```

### Permission errors
```bash
# Run as administrator or check file permissions
```

## Test Data

Demo credentials:
- Username: `John Doe`
- Password: `ThisIsNotAPassword`

Site URL: `https://katalon-demo-cura.herokuapp.com`

## License

MIT License - Free for educational and testing purposes
