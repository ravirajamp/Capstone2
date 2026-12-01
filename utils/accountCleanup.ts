import type { Page } from '@playwright/test';
import type { HomePage } from '../pages/HomePage';
import type { LoginPage } from '../pages/LoginPage';
import type { SignupPage } from '../pages/SignupPage';
import type { UserProfile } from './testDataFactory';

type CreatedAccount = {
  page: Page;
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  user: UserProfile;
  accountCreationAttempted: boolean;
  accountDeleted: boolean;
};

export async function cleanupCreatedAccount({
  page,
  homePage,
  loginPage,
  signupPage,
  user,
  accountCreationAttempted,
  accountDeleted,
}: CreatedAccount): Promise<void> {
  if (!accountCreationAttempted || accountDeleted) {
    return;
  }

  if (await signupPage.accountDeletedHeading.isVisible()) {
    return;
  }

  const queueFullHeading = page.getByRole('heading', {
    name: 'This website is under heavy load (queue full)',
  });

  if (!(await homePage.deleteAccountLink.isVisible())) {
    let loggedIn = false;

    for (let attempt = 0; attempt < 3; attempt++) {
      await page.goto('/login', { waitUntil: 'domcontentloaded' });
      if (await homePage.deleteAccountLink.isVisible()) {
        await homePage.expectLoggedInAs(user.name);
        loggedIn = true;
        break;
      }

      if (await queueFullHeading.isVisible()) {
        if (attempt < 2) {
          await page.waitForTimeout(5_000);
        }
        continue;
      }

      await loginPage.expectLoaded();
      await loginPage.login(user.email, user.password);

      if (await loginPage.loginError.isVisible()) {
        throw new Error(
          `Could not log in to delete test account "${user.email}": ${await loginPage.loginError.innerText()}`,
        );
      }

      await homePage.expectLoggedInAs(user.name);
      await homePage.deleteAccountLink.waitFor({ state: 'visible' });
      loggedIn = true;
      break;
    }

    if (!loggedIn) {
      throw new Error(`Could not log in to delete test account "${user.email}" after retries`);
    }
  }

  await homePage.deleteAccount();
  for (let attempt = 0; attempt < 3; attempt++) {
    if (await signupPage.accountDeletedHeading.isVisible()) {
      return;
    }

    if (!(await queueFullHeading.isVisible())) {
      await signupPage.expectAccountDeleted();
    }

    if (attempt < 2) {
      await page.waitForTimeout(5_000);
      await page.goto('/delete_account', { waitUntil: 'domcontentloaded' });
    }
  }

  await signupPage.expectAccountDeleted();
}
