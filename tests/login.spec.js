
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

import LoginPage from '../pages/Loginpage.js';

// CSV file path
const csvPath = path.join(
  process.cwd(),
  'test-data',
  'login-data.csv'
);

// Read CSV file
function readCsv(filePath) {
  const [headerLine, ...lines] = readFileSync(filePath, 'utf8')
    .trim()
    .split(/\r?\n/);

  const headers = headerLine.split(',').map(value => value.trim());

  return lines
    .filter(line => line.trim() && !line.trim().startsWith('#'))
    .map(line => {
      const values = line.split(',').map(value => value.trim());

      return Object.fromEntries(
        headers.map((header, index) => [header, values[index]])
      );
    });
}

// Read login test data
const loginData = readCsv(csvPath);
const invalidCsvPath = path.join(
  process.cwd(),
  'test-data',
  'invalid-login-data.csv'
);
const invalidLoginData = readCsv(invalidCsvPath);

// Execute login tests
for (const { email, password } of loginData) {

  test(`Verify successful login`, async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();

    await loginPage.login(email, password);

    // Verify successful login
    await expect(page).not.toHaveURL(/\/login(?:$|[?#])/);

  });
}

for (const { email, password } of invalidLoginData) {
  test(`verify login is unsucessfull with invalid credentials`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login(email, password);

    await loginPage.verifyErrorMessage();
    await expect(page).toHaveURL(/\/login(?:$|[?#])/);
  });
}

test('Verify error message when email is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();

    // Leave email field empty
    await loginPage.enterPassword('TestPassword123');

    // Click Login
    await loginPage.clickLogin();

    // Verify error message
    await loginPage.verifyEmptyEmailErrorMessage();
});

test('Verify error message when password is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();

    // Leave email field empty
    await loginPage.enterEmail('angitha@techversantinfo.com');

    // Click Login
    await loginPage.clickLogin();

    // Verify error message
    await loginPage.verifyEmptyPasswordErrorMessage();
});
