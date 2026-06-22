import { expect } from '@playwright/test';

exports.OrderCompletePage = class OrderCompletePage {

  constructor(page) {
    this.page = page;
    this.orderCompleteInfoBlock = page.locator('div.focused-checkout-form__form');
  }

  // Assertions
  async verifyOrderIsComplete() {
    await expect(this.page).toHaveTitle(/Complete/);
    await expect(this.orderCompleteInfoBlock).toContainText(/Order Complete!|Thank you for your purchase/);
  }
};