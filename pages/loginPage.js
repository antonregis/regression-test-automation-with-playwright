import { expect } from '@playwright/test';

exports.LoginPage = class LoginPage {

  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitButton = page.locator('#edit-submit');
    this.continueAsGuestBtn = page.locator('#edit-login-guest-continue');
    this.statusMessage = page.getByRole('alert', { name: 'Error message' });
  }

  // Actions
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async clickContinueAsGuest() {
    await this.continueAsGuestBtn.click();
  }

  // Assertions
  async verifyUserIsLoggedIn(username) {
    //console.log(await this.mainBodyBlock.textContent());
    //console.log(await this.userAccountBlock.textContent());
    await expect(this.userAccountBlock).toContainText(/My account|Log out/);
    await expect(this.mainBodyBlock).toContainText(username);
    await expect(this.mainBodyBlock).toContainText(/Member for|View|Payment methods|Edit|Orders/);
  }

  async verifyLoginErrorMessageIsVisible() {
    //console.log(await this.statusMessage.textContent());
    await expect(this.statusMessage).toContainText(/Unrecognized username or password. Forgot your password?/);
  }

  async verifyIsOnLoginPage() {
    //console.log(await this.page.url());
    await expect(this.page).toHaveURL(/\/user\/login/);
  }
};