export const TEST_ENV = {
  apiBaseUrl: process.env.PLAYWRIGHT_API_BASE_URL || 'http://localhost:5000/api',
  frontendBaseUrl: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173',
  testTenants: {
    primary: 'tenant-alpha-test',
    secondary: 'tenant-beta-test',
  },
};
