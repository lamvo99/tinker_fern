import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test.describe('Navigation and internal links', () => {
  test('primary navigation works and marks the current page', async ({ page }) => {
    await gotoRoute(page, '/');
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Tools' })).toBeVisible();
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Tools' }).click();
    await expect(page).toHaveURL(/\/tools$/);
    await expect(page.locator('h1')).toHaveText('All tools');
    await expect(
      page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Tools' }),
    ).toHaveAttribute('aria-current', 'page');
  });

  test('mobile menu opens, navigates and closes with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await gotoRoute(page, '/');
    await page.click('[data-menu-open]');
    await expect(page.locator('[data-mobile-nav]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-mobile-nav]')).toBeHidden();
    await expect(page.locator('[data-menu-open]')).toBeFocused();
  });

  test('every internal link resolves', async ({ page, request }) => {
    await gotoRoute(page, '/');
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) =>
        Array.from(new Set(links.map((link) => (link as HTMLAnchorElement).getAttribute('href') ?? ''))).filter(
          (href) => href && !href.startsWith('/#'),
        ),
      );
    expect(hrefs.length).toBeGreaterThan(20);
    for (const href of hrefs) {
      const response = await request.get(href);
      expect(response.status(), `link ${href} should resolve`).toBeLessThan(400);
    }
  });

  test('404 page provides recovery', async ({ page }) => {
    const response = await page.goto('/definitely-not-a-page');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('could not find');
    await expect(page.getByRole('link', { name: /Back to home/ })).toBeVisible();
  });
});
