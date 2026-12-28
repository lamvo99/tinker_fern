import { expect, test } from '@playwright/test';
import { CATEGORIES } from '../../src/data/categories';
import { PUBLISHED_TOOLS } from '../../src/tools/registry';
import { gotoRoute } from './helpers';

const routes = [
  '/',
  '/tools',
  ...CATEGORIES.map((category) => `/category/${category.slug}`),
  '/guides',
  '/private-tools',
  '/pdf-tools',
  '/namerly-privacy-policy',
  '/ar',
  '/ja',
  '/guides/image-formats-explained',
  '/guides/color-contrast-basics',
  '/guides/namerly-getting-started',
  '/guides/introducing-batchlume-batch-image-studio',
  '/compare/namerly-vs-other-batch-file-renamers',
  '/privacy/batchlume',
  '/apps',
  '/apps/batchlume',
  '/apps/namerly',
  '/about',
  '/privacy',
  '/terms',
  '/contact',
  '/search',
  '/offline',
];

test.describe('Runtime health', () => {
  test('no console errors, page errors or failed same-origin requests', async ({ page }) => {
    test.setTimeout(180_000);
    const problems: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
    page.on('requestfailed', (request) => {
      const failure = request.failure()?.errorText ?? '';
      if (!failure.includes('ERR_ABORTED')) problems.push(`requestfailed: ${request.url()} ${failure}`);
    });

    const allRoutes = [...routes, ...PUBLISHED_TOOLS.map((tool) => `/tools/${tool.slug}`)];
    for (const route of allRoutes) {
      await gotoRoute(page, route);
      await expect(page.locator('main#main')).toBeVisible();
    }
    expect(problems, problems.join('\n')).toEqual([]);
  });

  test('every tool module mounts and exposes its primary control', async ({ page }) => {
    test.setTimeout(120_000);
    for (const tool of PUBLISHED_TOOLS) {
      await gotoRoute(page, `/tools/${tool.slug}`);
      const root = page.locator(`[data-tool="${tool.id}"]`);
      await expect(root, tool.slug).toBeVisible();
      const primary = root.locator('.workbench :is(button, input, textarea, select):visible').first();
      await expect(primary, `${tool.slug} primary control`).toBeVisible();
    }
  });

  test('theme toggle persists without layout breakage', async ({ page }) => {
    await gotoRoute(page, '/');
    await page.click('[data-theme-toggle]');
    const theme = await page.evaluate(() => document.documentElement.dataset.theme);
    expect(['light', 'dark']).toContain(theme);
    await page.reload({ waitUntil: 'domcontentloaded' });
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(theme);
    await page.click('[data-theme-toggle]');
  });

  test('saved tools and recents appear on the home page', async ({ page }) => {
    await gotoRoute(page, '/tools/base64');
    await page.click('[data-favorite]');
    await page.evaluate(() => {
      localStorage.setItem('tinkerfern.recent.v1', JSON.stringify(['json-formatter']));
    });
    await gotoRoute(page, '/');
    await expect(page.locator('[data-favorites-list]')).toContainText('Base64');
    await expect(page.locator('[data-recent-list]')).toContainText('JSON Formatter');
  });
});
