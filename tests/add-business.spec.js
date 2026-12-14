import { expect, test } from '@playwright/test';
import BusinessPage from '../pages/BusinessPage.js';
import { login } from '../utils/auth.js';
import { readCsvData } from '../utils/testData.js';

const [loginData] = readCsvData('login-data.csv');
const businessData = readCsvData('business-data.csv');

for (const { websiteUrl } of businessData) {
  test(`Add business from ${websiteUrl}`, async ({ page }) => {
    // Website analysis and the app's dashboard transition can exceed Playwright's 30s default.
    test.setTimeout(120_000);

    // Log in
    await login(page, loginData);
    await expect(page).toHaveURL(/\/businesses/);

    const businessPage = new BusinessPage(page);
    await businessPage.openAddBusinessForm();
    await businessPage.analyzeWebsite(websiteUrl);
    await businessPage.fillEmptyProfileFields();
    await businessPage.createBusiness();

    await expect(page).toHaveURL(/dashboard/);
  });
}

