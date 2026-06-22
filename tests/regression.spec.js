import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { HomePage } from '../pages/homePage';
import { ProductListingPage } from '../pages/productListingPage';
import { ProductDetailPage } from '../pages/productDetailPage';
import { CartPage } from '../pages/cartPage';
import { LoginPage } from '../pages/loginPage';
import { OrderInfoPage } from '../pages/orderInfoPage';
import { ReviewPage } from '../pages/reviewPage';
import { credentials } from '../test-data/credentials';
import { MyAccountPage } from '../pages/myAccountPage';
import { OrderCompletePage } from '../pages/orderCompletePage';


let homePage
let loginPage
let myAccountPage
let productListingPage
let productDetailPage
let cartPage
let orderInfoPage
let reviewPage
let orderCompletePage

test.beforeEach(async ({ page, baseURL }) => {
  // Initialize page objects
  homePage = new HomePage(page);
  loginPage = new LoginPage(page);
  myAccountPage = new MyAccountPage(page);
  productListingPage = new ProductListingPage(page);
  productDetailPage = new ProductDetailPage(page);
  cartPage = new CartPage(page);
  orderInfoPage = new OrderInfoPage(page);
  reviewPage = new ReviewPage(page);
  orderCompletePage = new OrderCompletePage(page);
  
  // Arrange
  await page.goto(baseURL);
  await homePage.clickLogIn();
});

test.afterEach(async ({ page }) => {
  await page.waitForTimeout(2000);
  await page.close();
});


test('TC1. Verify successful user login with valid credentials', async ({ page }) => {
  // Act
  await loginPage.login(credentials.username, credentials.password);

  // Assert
  await myAccountPage.verifyUserIsLoggedIn(credentials.username);
});

test.describe('TC2. Verify login rejection with invalid credentials', () => {

  test('TC2a. Verify login rejection with invalid password', async ({ page }) => {
    // Act
    await loginPage.login(credentials.username, 'invalid_password');

    // Assert
    await loginPage.verifyLoginErrorMessageIsVisible();
    await loginPage.verifyIsOnLoginPage();
  });

  test('TC2b. Verify login rejection with invalid username', async ({ page }) => {
    // Act
    await loginPage.login('invalid_username', credentials.password);

    // Assert
    await loginPage.verifyLoginErrorMessageIsVisible();
    await loginPage.verifyIsOnLoginPage();
  });

});

test('TC3. Verify successful profile email update with valid password', async ({ page }) => {
  // Act
  await loginPage.login(credentials.username, credentials.password);
  await myAccountPage.clickEditBtn();
  const newEmail = faker.internet.email(); //Generate a valid random email
  await myAccountPage.submitNewEmail(newEmail, credentials.password);

  // Assert
  await myAccountPage.verifySuccessMessageAppears();
});

test('TC4. Verify profile email update failure with invalid password', async ({ page }) => {
  // Act
  await loginPage.login(credentials.username, credentials.password);
  await myAccountPage.clickEditBtn();
  const newEmail = faker.internet.email(); //Generate a valid random email
  await myAccountPage.submitNewEmail(newEmail, 'invalid_password');

  // Assert
  await myAccountPage.verifyFailureMessageAppears();
});

test('TC5. Verify checkout flow and successful payment completion', async ({ page }) => {
  // Test data
  const cardNo = '4111111111111111'; // Valid credit card
  
  // Act
  await loginPage.login(credentials.username, credentials.password);
  await myAccountPage.clickAllProductsLink();
  await productListingPage.clickRandomProduct();
  await productDetailPage.clickAddToCart();
  await productDetailPage.clickCartBtn();
  await cartPage.clickCheckout();
  await orderInfoPage.enterInfo(cardNo);
  await orderInfoPage.clickContinueToReview(); 
  await reviewPage.clickPayAndCompletePurchaseBtn();

  // Assert
  await orderCompletePage.verifyOrderIsComplete();
});

test('TC6. Verify purchase flow failure with invalid credit card', async ({ page }) => {
  // Test data
  const cardNo = '4111111111112222'; // Invalid credit card
  
  // Act
  await loginPage.login(credentials.username, credentials.password);
  await myAccountPage.clickAllProductsLink();
  await productListingPage.clickRandomProduct();
  await productDetailPage.clickAddToCart();
  await productDetailPage.clickCartBtn();
  await cartPage.clickCheckout();
  await orderInfoPage.enterInfo(cardNo);
  await orderInfoPage.clickContinueToReview(); 
  await reviewPage.clickPayAndCompletePurchaseBtn();

  // Assert
  await orderInfoPage.verifyInvalidCreditCardMessageIsVisible();
});