import { test, expect } from '../fixtures/testFixtures';
import { cleanupCreatedAccount } from '../utils/accountCleanup';
import { createSeedUser, createUniqueUser } from '../utils/testDataFactory';

test.describe('Authentication journeys @smoke @regression', () => {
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

  test('TC01 - Register a new user, verify session, then logout', async ({
    homePage,
    loginPage,
    signupPage,
  }) => {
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
    await homePage.logout();
    await loginPage.expectLoaded();
  });

  test('TC02 - Login, then logout', { tag: '@login' }, async ({
    homePage,
    loginPage,
  }) => {
    const seedUser = createSeedUser();

    await homePage.gotoHome();
    await homePage.goToSignupLogin();
    await loginPage.login(seedUser.email, seedUser.password);
    await homePage.expectLoggedInAs(seedUser.name);
    await homePage.logout();
    await loginPage.expectLoaded();
  });
});
