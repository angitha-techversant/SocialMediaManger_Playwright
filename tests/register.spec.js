import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.js';

test('User Registration', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await page.goto('https://socialmedia.demoserver.work/login');

    await registerPage.openRegistrationPage();

    await registerPage.enterRegistrationDetails(
        'Test User',
        `demouser124@yopmail.com`,
        'Test@12345',
        'Test@12345'
    );

   await registerPage.clickCreateAccount();
    // Add the success-message assertion after identifying
    // the actual success message displayed by the application.
    await expect(page).toHaveURL(/business-setup/);
});