import { test } from '../fixtures/testFixtures';
import { cleanupCreatedAccount } from '../utils/accountCleanup';
import { createPaymentDetails, createUniqueUser } from '../utils/testDataFactory';
import users from '../testdata/users.json';

test.describe('Checkout and order placement @smoke @regression', () => {
  let user = createUniqueUser();
  let accountCreationAttempted = false;
  let accountDeleted = false;

  test.beforeEach(() => {
    user = createUniqueUser();
    accountCreationAttempted = false;
    accountDeleted = false;
  });

  test.afterEach(async ({ page, homePage, loginPage, signupPage }) => {
    await cleanupCreatedAccount({
      page,
      homePage,
      loginPage,
      signupPage,
      user,
      accountCreationAttempted,
      accountDeleted,
    });
  });

  test('TC04 - Place an order end-to-end and validate confirmation', async ({
    homePage,
    loginPage,
    signupPage,
    productsPage,
    cartPage,
    checkoutPage,
  }) => {
    const payment = createPaymentDetails({ nameOnCard: user.name });

    await homePage.gotoHome();
    await homePage.goToSignupLogin();
    await loginPage.expectLoaded();
    await loginPage.startSignup(user.name, user.email);
    await signupPage.expectAccountInfoForm();
    accountCreationAttempted = true;
    await signupPage.completeRegistration(user);
    await signupPage.expectAccountCreated();
    await signupPage.continueAfterAccountCreated();
    await homePage.expectLoggedInAs(user.name);

    await homePage.goToProducts();
    await productsPage.expectLoaded();
    await productsPage.addProductToCartByName(users.products.blueTop);
    await productsPage.viewCartFromModal();
    await cartPage.expectLoaded();
    await cartPage.expectProductInCart(users.products.blueTop);
    await cartPage.proceedToCheckout();

    await checkoutPage.expectCheckoutLoaded();
    await checkoutPage.expectDeliveryContains(user.firstName);
    await checkoutPage.placeOrderWithComment('Capstone order placement validation');
    await checkoutPage.fillPaymentAndConfirm(payment);
    await checkoutPage.expectOrderPlaced();
  });
});
