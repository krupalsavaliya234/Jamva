import { expect, test } from '../fixtures/base.fixture.js';
import { TEST_ENV } from '../helpers/test-env.js';

test.describe('JAMVA Application Foundation', () => {
  test('renders foundation landing page without runtime errors', async ({ page, homePage }) => {
    const pageErrors = [];
    page.on('pageerror', (error) => {
      pageErrors.push(error.message);
    });

    await homePage.goto();

    await expect(page).toHaveTitle('JAMVA – Restaurant OS');
    await expect(homePage.heading).toBeVisible();
    await expect(homePage.foundationNotice).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('redirects unknown routes to the home foundation page', async ({ page, homePage }) => {
    await page.goto('/non-existent-route');
    await expect(page).toHaveURL(/\/$/);
    await expect(homePage.heading).toBeVisible();
  });

  test('backend health endpoint responds with ok status', async ({ request }) => {
    const response = await request.get(`${TEST_ENV.apiBaseUrl}/health`);
    expect(response.status()).toBe(200);

    const payload = await response.json();
    expect(payload.status).toBe('ok');
    expect(payload.service).toBe('jamva-backend');
    expect(payload.database).toBeDefined();
    expect(['connected', 'disconnected', 'not_configured']).toContain(payload.database.status);
  });
});
