import { test, expect } from '../fixtures/testFixtures';
import { createSeedUser } from '../utils/testDataFactory';

test.describe('Login journey @smoke', () => {
  test('Login with valid credentials and verify session', {tag: '@seed'}, async ({
    homePage,
    loginPage,
    page,
  }, testInfo) => {
    const user = createSeedUser();

    await homePage.gotoHome();
    await homePage.goToSignupLogin();
    await loginPage.expectLoaded();
    await loginPage.login(user.email, user.password);
    await homePage.expectLoggedInAs(user.name);
    await page.context().storageState({ path: testInfo.outputPath('storage-state.json') });
  });
});
