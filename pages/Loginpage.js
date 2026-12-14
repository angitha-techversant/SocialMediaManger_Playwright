
import { expect } from '@playwright/test';

class LoginPage {
    constructor(page) {
        this.page = page;

        this.emailInput = page.getByPlaceholder('Enter your email', {
            exact: true
        });

        this.passwordInput = page.getByPlaceholder('Enter your password', {
            exact: true
        });

        this.loginButton = page.getByRole('button', { name: 'Sign In' })
    }

    async navigateToLogin() {
        await this.page.goto('/login');
    }

    async enterEmail(email) {
        await this.emailInput.click();
        await expect(this.emailInput).toBeEditable();
        await this.emailInput.fill(email);
    }

    async enterPassword(password) {
        

        await this.passwordInput.click();
        await expect(this.passwordInput).toBeEditable();
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async verifySuccessfulLogin() {
        await expect(this.page).not.toHaveURL(/\/login(?:$|[?#])/);
    }

    async verifyPageTitle(titlePattern) {
        await expect(this.page).toHaveTitle(titlePattern);
    }

    async verifyErrorMessage() {
        await expect(
            this.page.getByText('Invalid email or password', {
                exact: true
            })
        ).toBeVisible();
    }

    async verifyEmptyEmailErrorMessage() {
        await expect(
            this.page.getByText('Email address is required.', {
                exact: true
            })
        ).toBeVisible();
    }

    async verifyEmptyPasswordErrorMessage() {
        await expect(
            this.page.getByText('Password is required.', {
                exact: true
            })
        ).toBeVisible();
    }
}

export default LoginPage;



