export class RegisterPage {
    constructor(page) {
        this.page = page;

       this.registerLink = page.getByText('Register', {
    exact: true
});
        this.nameInput = page.getByPlaceholder("Your name", { exact: true })
        this.emailInput = page.getByPlaceholder("you@company.com", { exact: true })
        this.passwordInput = page.locator('input[name="password"]');
        this.confirmPasswordInput = page.locator('input[name="confirmPassword"]');
        this.createAccountButton = page.getByRole('button', { name: /Create Account/i });
    }

    async openRegistrationPage() {
        await this.registerLink.click();
    }

    async enterRegistrationDetails(nameInput, emailInput, passwordInput, confirmPasswordInput) {
        await this.nameInput.fill(nameInput);
        await this.emailInput.fill(emailInput);
        await this.passwordInput.fill(passwordInput);
        await this.confirmPasswordInput.fill(confirmPasswordInput);
    }

    async clickCreateAccount() {
        await this.createAccountButton.click();
    }

}