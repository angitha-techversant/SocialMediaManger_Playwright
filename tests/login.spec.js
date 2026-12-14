import { test, expect } from '@playwright/test';
import LoginPage from '../pages/Loginpage.js';
import { login } from '../utils/auth.js';
import { readCsvData } from '../utils/testData.js';

const validLoginData = readCsvData('login-data.csv');
const invalidLoginData = readCsvData('invalid-login-data.csv');

for (const credentials of validLoginData) {
  test(`Verify successful login for ${credentials.email}`, async ({ page }) => {
    await login(page, credentials);
    await expect(page).not.toHaveURL(/\/login(?:$|[?#])/);
  });
}

for (const credentials of invalidLoginData) {
  test(`Verify unsuccessful login for ${credentials.email}`, async ({ page }) => {
    await login(page, credentials);

    const loginPage = new LoginPage(page);
    await loginPage.verifyErrorMessage();
    await expect(page).toHaveURL(/\/login(?:$|[?#])/);
  });
}

test('Verify error message when email is empty', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.enterPassword('TestPassword123');
  await loginPage.clickLogin();
  await loginPage.verifyEmptyEmailErrorMessage();
});

test('Verify error message when password is empty', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.enterEmail(validLoginData[0].email);
  await loginPage.clickLogin();
  await loginPage.verifyEmptyPasswordErrorMessage();
});
