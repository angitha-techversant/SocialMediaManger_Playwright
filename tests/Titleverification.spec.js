// @ts-check
import { test } from '@playwright/test';
import LoginPage from '../pages/Loginpage.js';

test('has title', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.verifyPageTitle(/Social Media/);
});


