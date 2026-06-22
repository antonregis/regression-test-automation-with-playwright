import { expect } from '@playwright/test';


exports.MyAccountPage = class MyAccountPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.usernameBlock = page.locator('h1.page-title.text-center.underline');
    this.mainBodyBlock = page.getByRole('main');
    this.userAccountBlock = page.locator('div.d-flex.align-items-center.justify-content-between.fw-light');    
    this.editBtn = page.getByRole('link', { name: 'Edit' });
    this.passwordInput = page.locator('#edit-current-pass');
    this.emailInput = page.locator('#edit-mail');
    this.saveBtn = page.locator("#edit-submit");
    this.statusMessage = page.locator('.alert');
    this.allProductsLink = page.locator("header[role='banner'] li:nth-child(1) a:nth-child(1)");
  }

  // Actions
  async clickEditBtn() {
    await this.editBtn.click();
  }

  async submitNewEmail(newEmail, password) {
    await this.passwordInput.fill(password);
    await this.emailInput.fill(newEmail);
    await this.saveBtn.click();
  }

  async clickAllProductsLink() {
    await this.allProductsLink.click();
  }

  // Assertions
  async verifyUserIsLoggedIn(username) {
    //console.log(await this.mainBodyBlock.textContent());
    //console.log(await this.userAccountBlock.textContent());
    await expect(this.userAccountBlock).toContainText(/My account|Log out/);
    await expect(this.mainBodyBlock).toContainText(username);
    await expect(this.mainBodyBlock).toContainText(/Member for|View|Payment methods|Edit|Orders/);
  }

  async verifySuccessMessageAppears() {
    //console.log(await this.statusMessage.textContent());
    await expect(this.statusMessage).toContainText(/The changes have been saved./);
  }

  async verifyFailureMessageAppears() {
    //console.log(await this.statusMessage.textContent());
    await expect(this.statusMessage).toContainText(/Your current password is missing or incorrect; it's required to change the Email./);
  }
};