export class RegisterPage {
    constructor(page) {
        this.page = page;
        
       this.registerLink = page.getByText('Register', {
    exact: true
});
        this.nameInput =page.getByPlaceholder("Jane Doe", { exact: true })
        this.emailInput = page.getByPlaceholder("Enter your email", { exact: true })
        this.passwordInput = page.getByPlaceholder("Create a password", { exact: true })
        this.confirmPasswordInput = page.getByPlaceholder("Re-enter your password", { exact: true })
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