// Test Data for CURA Healthcare Service Tests

const TEST_DATA = {
  // Demo Account Credentials
  demoAccount: {
    valid: {
      username: 'John Doe',
      password: 'ThisIsNotAPassword'
    },
    invalid: {
      username: 'WrongUser',
      password: 'WrongPassword'
    }
  },

  // Appointment Test Data
  appointment: {
    validFacility: 'Hongkong CURA Healthcare Center',
    validDate: '10/06/2026',
    validDateISO: '2026-06-10',
    validComment: 'This is a test appointment booking via Playwright automation',
    validCommentArabic: 'هذه بيانات تجريبية',
    validCommentSpecialChars: 'Test @#$%^&*()!',
    validCommentMaxLength: 'A'.repeat(500),

    facilities: [
      'Hongkong CURA Healthcare Center',
      'Seoul CURA Healthcare Center',
      'Tokyo CURA Healthcare Center',
      'Paris CURA Healthcare Center',
      'London CURA Healthcare Center'
    ],

    healthcarePrograms: [
      { name: 'Medicaid', selector: '#radio_program_medicaid' },
      { name: 'Medicare', selector: '#radio_program_medicare' },
      { name: 'None', selector: '#radio_program_none' }
    ],

    invalidDates: [
      'invalid-date',
      '00/00/0000',
      'abc',
      '13/32/2026'
    ],

    futureDates: [
      '10/06/2026',
      '15/06/2026',
      '20/06/2026'
    ],

    pastDates: [
      '01/01/2020',
      '15/12/2021',
      '30/06/2022'
    ]
  },

  // Profile Test Data
  profile: {
    valid: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1-555-123-4567',
      dateOfBirth: '15/03/1990',
      address: '123 Main Street',
      city: 'New York',
      zipCode: '10001',
      country: 'United States'
    },

    invalid: {
      email: 'not-an-email',
      phone: 'abc',
      dateOfBirth: 'invalid-date'
    },

    longValues: {
      firstName: 'A'.repeat(100),
      lastName: 'B'.repeat(100),
      address: 'C'.repeat(200),
      city: 'D'.repeat(100),
      comment: 'E'.repeat(1000)
    }
  },

  // Navigation Test URLs
  navigation: {
    home: '/home.php',
    login: '/profile.php#login',
    appointment: '/appointment.php',
    history: '/history.php',
    profile: '/profile.php#profile'
  },

  // Expected Page Content
  expectedContent: {
    homeHeading: 'CURA Healthcare Service',
    homeSubHeading: 'We Care About Your Health',
    loginHeading: 'Login',
    loginSubtitle: 'Please login to make appointment.',
    appointmentHeading: 'Make Appointment',
    historyHeading: 'History',
    historySubtitle: 'Below is your appointment history'
  },

  // Error Messages
  errorMessages: {
    invalidLogin: 'Login failed! Please ensure the username and password match.',
    invalidEmail: 'Please enter a valid email address',
    requiredField: 'This field is required',
    invalidDate: 'Please enter a valid date'
  },

  // Success Messages
  successMessages: {
    profileSaved: 'Profile saved successfully!',
    appointmentBooked: 'Appointment booked successfully!'
  },

  // Footer Information
  footer: {
    address: 'Atlanta 550 Pharr Road NE Suite 525\nAtlanta, GA 30305',
    phone: '(678) 813-1KMS',
    email: 'info@katalon.com',
    copyright: 'Copyright © CURA Healthcare Service 2026'
  },

  // Contact Info
  contact: {
    validPhone: '(678) 813-1KMS',
    validEmail: 'info@katalon.com'
  }
};

// Helper Functions
const helpers = {
  // Generate random string
  randomString: (length = 10) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },

  // Generate random email
  randomEmail: () => {
    return `test${helpers.randomString(8)}@example.com`;
  },

  // Generate random phone
  randomPhone: () => {
    return `+1-555-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;
  },

  // Get today's date formatted
  getTodayFormatted: () => {
    const today = new Date();
    return `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;
  },

  // Get future date formatted
  getFutureDateFormatted: (daysAhead = 7) => {
    const future = new Date();
    future.setDate(future.getDate() + daysAhead);
    return `${future.getMonth() + 1}/${future.getDate()}/${future.getFullYear()}`;
  },

  // Format date for input (YYYY-MM-DD)
  formatDateForInput: (date = new Date()) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  // Format date for display (MM/DD/YYYY)
  formatDateForDisplay: (dateStr) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  },

  // Sleep/Wait helper
  sleep: (ms = 1000) => {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  // Retry helper
  retry: async (fn, maxRetries = 3, delay = 1000) => {
    let lastError;
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        if (i < maxRetries - 1) {
          await helpers.sleep(delay);
        }
      }
    }
    throw lastError;
  }
};

module.exports = { TEST_DATA, helpers };
