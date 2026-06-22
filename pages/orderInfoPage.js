import { expect } from '@playwright/test';

exports.OrderInfoPage = class OrderInfoPage {

  constructor(page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.countrySelect = page.getByRole('combobox', { name: 'Country' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last name' });
    this.addressInput = page.getByLabel('Street address', { exact: true });
    this.cityInput = page.getByRole('textbox', { name: 'City' });
    this.stateSelect = page.getByRole('combobox', { name: 'State' });
    this.zipCodeInput = page.getByRole('textbox', { name: 'Zip code' });
    this.cardNoInput = page.locator('[id*="edit-payment-information-add-payment-method-payment-details-number"]');
    this.monthSelect = page.locator('[name="payment_information[add_payment_method][payment_details][expiration][month]"]');
    this.yearSelect = page.locator('[name="payment_information[add_payment_method][payment_details][expiration][year]"]');
    this.cvvInput = page.getByRole('textbox', { name: 'CVV' });
    this.continueToReviewBtn = page.locator('input[value="Continue to review"]');
    this.creditCardRadioBtn = page.locator("//label[normalize-space()='Credit card']");
    //this.selectAnAddressSelect = page.getByRole('combobox', { name: 'Select an address' });
    this.saveToMyAddressBookCheckbox = page.getByRole('checkbox', { name: 'Save to my address book.' });
    this.returnedExistingAddress = page.locator('p.address');
    this.statusMsg = page.getByRole('alert');
  }

  // Helpers
  async getNextMonth() {
    return String(new Date().getMonth() + 2).padStart(2, '0'); // +1 month from today
  }

  async getNextYear() {
    return String(new Date().getFullYear() + 1).slice(-2); // +1 year from today
  }

  // Actions
  async fillContactInfo(email) {
    await this.emailInput.fill(email);
  }

  async fillShippingInfo(country, firstName, lastName, address, city, state, zipCode) {
    await this.countrySelect.selectOption(country);
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.scrollIntoViewIfNeeded();
    await this.addressInput.fill(address);
    await this.cityInput.fill(city);
    await this.stateSelect.selectOption(state);
    await this.zipCodeInput.fill(zipCode);
  }

  async fillPaymentInfo(cardNo, month, year, cvv) {
    // console.log({ cardNo, month, year, cvv });
    await this.cvvInput.scrollIntoViewIfNeeded();
    await this.cardNoInput.fill(cardNo);
    await this.monthSelect.selectOption(month);
    await this.yearSelect.selectOption(year);
    await this.cvvInput.fill(cvv);
  }

  async clickContinueToReview() {
    await this.continueToReviewBtn.scrollIntoViewIfNeeded();
    await this.continueToReviewBtn.click();
  }

  async clickCreditCardRadioBtn() {
    await this.creditCardRadioBtn.scrollIntoViewIfNeeded();
    await this.creditCardRadioBtn.click();
  }

  async clickSaveToMyAddressBookCheckbox() {
    await this.saveToMyAddressBookCheckbox.scrollIntoViewIfNeeded();
    await this.saveToMyAddressBookCheckbox.click();
  }

  async enterInfo(cardNo) {
    if (await this.returnedExistingAddress.isVisible()) {
    // Do nothing
    } else if (await this.countrySelect.isVisible()) {
        const country = 'United States';
        const firstName = 'John';
        const lastName = 'Doe';
        const address = '9531 Heather Rd, Beverly Hills';
        const city = 'Los Angeles';
        const state = 'California';
        const zipCode = '90210';
        await this.fillShippingInfo(country, firstName, lastName, address, city, state, zipCode);
        await this.clickSaveToMyAddressBookCheckbox() 
    } else {
        throw new Error('Neither Country dropdown or existing address found');
    }

    await this.clickCreditCardRadioBtn();
    
    const month = await this.getNextMonth();
    const year = await this.getNextYear();
    await this.fillPaymentInfo(cardNo, month, year, '123');

  }

  // Assertions
  async verifyInvalidCreditCardMessageIsVisible() {
    //console.log(await this.statusMsg.textContent());
    await expect(this.statusMsg).toContainText(/You have entered an invalid credit card number./);
  }
};