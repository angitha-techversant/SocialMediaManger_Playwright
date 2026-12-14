import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.js';
import LoginPage from '../pages/Loginpage.js';
import { readCsvData } from '../utils/testData.js';

const registrationUsers = readCsvData('registration-data.csv');

for (const registrationData of registrationUsers) {
  test(`User Registration: ${registrationData.email}`, async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();

    await registerPage.openRegistrationPage();

    await registerPage.enterRegistrationDetails(
        registrationData.name,
        registrationData.email,
        registrationData.password,
        registrationData.confirmPassword
    );

    await registerPage.clickCreateAccount();
    // Add the success-message assertion after identifying
    // the actual success message displayed by the application.
    await expect(page).toHaveURL(/business-setup/);
  });
}
