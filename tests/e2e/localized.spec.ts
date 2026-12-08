import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';
import { LOCALES, TRANSLATED_LOCALES } from '../../src/i18n/config';
import { HOME_COPY } from '../../src/i18n/home';

for (const locale of TRANSLATED_LOCALES) {
  test.describe(`localized home ${locale.code}`, () => {
    test('renders localized metadata, hreflang and content', async ({ page }) => {
      await gotoRoute(page, `/${locale.path}`);
      await expect(page.locator('html')).toHaveAttribute('lang', locale.htmlLang);
      await expect(page.locator('html')).toHaveAttribute('dir', locale.dir);
      await expect(page.locator('h1')).toHaveText(HOME_COPY[locale.code].h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://www.tinkerfern.work/${locale.path}`,
      );
      expect(await page.locator('link[hreflang]').count()).toBe(LOCALES.length + 1);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', locale.ogLocale);
      await expect(page.locator('#localized-popular')).toBeVisible();
      await expect(page.locator('details.faq')).toHaveCount(4);
      await expect(page.locator('footer .footer-languages a')).toHaveCount(LOCALES.length);
    });

    test('language selector links to the localized page', async ({ page }) => {
      await gotoRoute(page, `/${locale.path}`);
      const select = page.locator('.header-actions select[data-lang-select]');
      await expect(select).toHaveValue(`/${locale.path}`);
      await select.selectOption('/ja');
      await page.waitForURL('**/ja');
      await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
    });
  });
}

test('localized titles and descriptions are unique', async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const locale of TRANSLATED_LOCALES) {
    await gotoRoute(page, `/${locale.path}`);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(title).toBeTruthy();
    expect(description).toBeTruthy();
    expect(titles.has(title)).toBe(false);
    expect(descriptions.has(description ?? '')).toBe(false);
    titles.add(title);
    descriptions.add(description ?? '');
  }
});
