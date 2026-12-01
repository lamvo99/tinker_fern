import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test.describe('Search', () => {
  test('shows results for a query and updates the URL', async ({ page }) => {
    await gotoRoute(page, '/search');
    await page.fill('[data-search-input]', 'json');
    await expect(page.locator('[data-search-results] a').first()).toContainText('JSON');
    await expect(page).toHaveURL(/q=json/);
    await expect(page.locator('[data-search-suggestions]')).toBeHidden();
  });

  test('supports a direct query parameter', async ({ page }) => {
    await gotoRoute(page, '/search?q=compress');
    await expect(page.locator('[data-search-count]')).toContainText('result');
    await expect(page.locator('[data-search-results]')).toContainText('Image Compressor');
  });

  test('recovers from no results', async ({ page }) => {
    await gotoRoute(page, '/search');
    await page.fill('[data-search-input]', 'zzzzzzzz');
    await expect(page.locator('[data-search-empty]')).toBeVisible();
    await page.click('[data-search-clear]');
    await expect(page.locator('[data-search-empty]')).toBeHidden();
    await expect(page.locator('[data-search-input]')).toHaveValue('');
  });

  test('renders a hostile query as text, never HTML', async ({ page }) => {
    const payload = '<img src=x onerror="window.__xss=1">';
    await gotoRoute(page, `/search?q=${encodeURIComponent(payload)}`);
    await expect(page.locator('[data-search-input]')).toHaveValue(payload);
    await expect(page.locator('[data-search-results] img')).toHaveCount(0);
    const injected = await page.evaluate(() => (window as unknown as { __xss?: number }).__xss);
    expect(injected).toBeUndefined();
    await expect(page.locator('body')).toContainText(payload);
  });

  test('filters the tools index without a reload', async ({ page }) => {
    await gotoRoute(page, '/tools');
    const before = await page.locator('[data-tool-item]:visible').count();
    await page.fill('#tool-filter', 'image');
    const after = await page.locator('[data-tool-item]:visible').count();
    expect(after).toBeLessThan(before);
    await page.fill('#tool-filter', '');
    await page.getByRole('button', { name: 'Calculators', exact: true }).click();
    await expect(page.locator('[data-tool-item]:visible')).toHaveCount(3);
    await page.fill('#tool-filter', 'zzzzz');
    await expect(page.locator('[data-empty]')).toBeVisible();
    await page.click('[data-clear-filters]');
    await expect(page.locator('[data-empty]')).toBeHidden();
  });
});
