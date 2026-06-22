import { expect } from '@playwright/test';

exports.ReviewPage = class ReviewPage {

  constructor(page) {
    this.page = page;
    this.payAndCompletePurchaseBtn = page.locator('#edit-actions-next');
  }

  // Actions
  async clickPayAndCompletePurchaseBtn() {
    await this.payAndCompletePurchaseBtn.click();
  }

  // Assertions
  async verifyReviewPageIsVisible() {
    await expect(this.page).toHaveTitle(/Review/);
    await expect(this.payAndCompletePurchaseBtn).toBeVisible();
  }
};