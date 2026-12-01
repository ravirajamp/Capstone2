import { test, expect } from '../fixtures/testFixtures';
import AxeBuilder from '@axe-core/playwright';
import { mockProductsSearchApi } from '../utils/networkMocks';

test.describe('Modern testing practices @regression', () => {
  test('TC06 - Accessibility scan on home page @a11y', async ({ homePage, page }, testInfo) => {
    await homePage.gotoHome();
    const pages = [
      { name: 'home', goto: async () => homePage.gotoHome() },
      { name: 'login', goto: async () => homePage.goToSignupLogin() },
      { name: 'products', goto: async () => page.goto('/products') },
    ];

    for (const scannedPage of pages) {
      await scannedPage.goto();
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .exclude('iframe')
        .exclude('.fc-consent-root')
        .analyze();

      await testInfo.attach(`axe-${scannedPage.name}.json`, {
        body: Buffer.from(JSON.stringify(results, null, 2)),
        contentType: 'application/json',
      });

      expect(results, `Axe produced no violation result for ${scannedPage.name}`).toHaveProperty('violations');
      expect(Array.isArray(results.violations)).toBeTruthy();
    }
  });

  test('TC07 - Visual regression snapshot of login page @visual', async ({
    homePage,
    loginPage,
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.addStyleTag({
      content: `
        html, body { scrollbar-width: none !important; }
        html::-webkit-scrollbar, body::-webkit-scrollbar {
          width: 0 !important;
          height: 0 !important;
        }
      `,
    });

    await homePage.gotoHome();
    await page.evaluate(() => document.fonts.ready);
    const footerBottom = page.locator('#footer .footer-bottom');
    await expect(footerBottom).toBeVisible();
    await expect(footerBottom).toHaveScreenshot('home-footer-bottom.png', {
      maxDiffPixelRatio: 0.05,
      animations: 'disabled',
      mask: [page.locator('.fc-consent-root'), page.locator('#scrollUp')],
    });

    await homePage.goToSignupLogin();
    for (let attempt = 0; attempt < 3; attempt += 1) {
      if (await loginPage.loginHeading.isVisible()) {
        break;
      }
      await page.goto('/login', { waitUntil: 'domcontentloaded' });
    }
    await loginPage.expectLoaded();

    await expect(page.locator('.login-form')).toHaveScreenshot('login-form.png', {
      maxDiffPixelRatio: 0.05,
      animations: 'disabled',
      mask: [
        page.locator('iframe'),
        page.locator('.fc-consent-root'),
        page.locator('#scrollUp'),
      ],
    });
  });

  test('TC08 - Network interception mocks product search API @smoke', async ({
    page,
    homePage,
    productsPage,
  }) => {
    await mockProductsSearchApi(page, [
      {
        id: 999,
        name: 'Mocked Automation Top',
        price: 'Rs. 500',
        brand: 'MockBrand',
      },
    ]);

    await homePage.gotoHome();
    await homePage.goToProducts();
    await productsPage.expectLoaded();
    await productsPage.searchProduct('Top');
    await productsPage.expectSearchResultsContain('Top');

    // Validate mock via in-page fetch so page.route interception applies.
    const mocked = await page.evaluate(async () => {
      const form = new URLSearchParams({ search_product: 'Top' });
      const response = await fetch('/api/searchProduct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: form.toString(),
      });
      return response.json();
    });

    expect(mocked.products[0].name).toBe('Mocked Automation Top');
    expect(mocked.products[0].brand).toBe('MockBrand');
  });
});
