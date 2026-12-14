import LoginPage from '../pages/Loginpage.js';

export async function login(page, credentials) {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.login(credentials.email, credentials.password);
}
