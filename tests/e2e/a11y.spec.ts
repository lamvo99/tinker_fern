import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PUBLISHED_TOOLS } from '../../src/tools/registry';
import { VERIFIED_APPS } from '../../src/data/apps';
import { TRANSLATED_LOCALES } from '../../src/i18n/config';
import { gotoRoute, primePage } from './helpers';

const guideRoutes = readdirSync(join(process.cwd(), 'dist', 'guides'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => `/guides/${entry.name}`);
const compareRoutes = readdirSync(join(process.cwd(), 'dist', 'compare'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => `/compare/${entry.name}`);

const routes = [
  '/',
  '/tools',
  '/category/image',
  '/category/pdf',
  '/guides',
  '/private-tools',
  '/pdf-tools',
  '/namerly-privacy-policy',
  '/privacy/batchlume',
  '/privacy/civimorph',
  '/privacy/ahatrove',
  '/vi/privacy/ahatrove',
  '/vi/privacy/civimorph',
  ...TRANSLATED_LOCALES.map((locale) => `/${locale.path}`),
  ...guideRoutes,
  ...compareRoutes,
  ...VERIFIED_APPS.map((app) => `/apps/${app.slug}`),
  '/apps',
  '/about',
  '/privacy',
  '/terms',
  '/contact',
  '/search',
  '/offline',
];

test.describe('Accessibility (axe, WCAG 2.2 AA target)', () => {
  for (const route of routes) {
    test(`no serious violations on ${route}`, async ({ page }) => {
      if (route.endsWith('/privacy/civimorph')) {
        // Long-form 55-section policy pages need more than the default 45 s for the full-page axe scan.
        test.setTimeout(180_000);
      }
      await gotoRoute(page, route);
      await primePage(page);
      const results = await new AxeBuilder({
        page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]['page'],
      })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const serious = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      expect(
        serious.map((violation) => `${violation.id}: ${violation.help} (${violation.nodes.length} nodes)`),
        JSON.stringify(serious, null, 2),
      ).toEqual([]);
    });
  }

  for (const tool of PUBLISHED_TOOLS) {
    test(`no serious violations on tool page ${tool.slug}`, async ({ page }) => {
      await gotoRoute(page, `/tools/${tool.slug}`);
      await primePage(page);
      const results = await new AxeBuilder({
        page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]['page'],
      })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const serious = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      expect(
        serious.map((violation) => `${violation.id}: ${violation.help} (${violation.nodes.length} nodes)`),
        JSON.stringify(serious, null, 2),
      ).toEqual([]);
    });
  }

  test('keyboard focus is visible on primary controls', async ({ page }) => {
    await gotoRoute(page, '/tools/json-formatter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => {
      const element = document.activeElement as HTMLElement | null;
      if (!element) return null;
      const style = getComputedStyle(element);
      return { width: style.outlineWidth, style: style.outlineStyle };
    });
    expect(outline).not.toBeNull();
    expect(outline?.style).not.toBe('none');
  });
});
