import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { PUBLISHED_TOOLS } from '../../src/tools/registry';
import { gotoRoute, primePage } from './helpers';

const screenshotDir = join(process.cwd(), 'docs', 'qa', 'screenshots');
mkdirSync(screenshotDir, { recursive: true });

const viewports = [
  { name: 'mobile-320', width: 320, height: 640 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1366', width: 1366, height: 768 },
  { name: 'wide-1920', width: 1920, height: 1080 },
];

const coreRoutes = [
  '/',
  '/tools',
  '/pdf-tools',
  '/search',
  '/guides',
  '/private-tools',
  '/ar',
  '/ja',
  '/apps',
  '/apps/namerly',
  '/guides/namerly-getting-started',
  '/guides/introducing-batchlume-batch-image-studio',
  '/compare/namerly-vs-other-batch-file-renamers',
  '/privacy/batchlume',
  '/privacy',
];

test.describe('Responsive layout', () => {
  for (const viewport of viewports) {
    test(`no horizontal overflow at ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      for (const route of coreRoutes) {
        await gotoRoute(page, route);
        const overflow = await page.evaluate(() => {
          const documentElement = document.documentElement;
          return {
            scrollWidth: documentElement.scrollWidth,
            clientWidth: documentElement.clientWidth,
          };
        });
        expect(overflow.scrollWidth, `page overflow on ${route} at ${viewport.name}`).toBeLessThanOrEqual(
          overflow.clientWidth + 1,
        );
      }
    });
  }

  test('tool workbenches do not overflow at 320px', async ({ page }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width: 320, height: 640 });
    for (const tool of PUBLISHED_TOOLS) {
      await gotoRoute(page, `/tools/${tool.slug}`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `tool overflow: ${tool.slug}`).toBeLessThanOrEqual(1);
    }
  });

  test('guides with tables and code blocks do not overflow at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const slug of [
      'unix-timestamps-explained',
      'url-encoding-explained',
      'images-to-pdf-guide',
      'namerly-getting-started',
      'namerly-free-vs-pro',
      'namerly-vs-other-batch-file-renamers',
      'introducing-batchlume-batch-image-studio',
    ]) {
      const route = slug.startsWith('namerly-vs-') ? `/compare/${slug}` : `/guides/${slug}`;
      await gotoRoute(page, route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `guide overflow: ${slug}`).toBeLessThanOrEqual(1);
    }
  });
});

test.describe('Screenshots for the visual QA report', () => {
  test.describe.configure({ timeout: 180_000 });

  test('desktop screenshots of every route and tool', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    for (const route of coreRoutes) {
      await gotoRoute(page, route);
      const name = route === '/' ? 'home' : route.replace(/\//g, '-').replace(/^-|-$/g, '');
      await primePage(page);
      await page.screenshot({ path: join(screenshotDir, `desktop-${name}.png`), fullPage: true });
    }
    for (const tool of PUBLISHED_TOOLS) {
      await gotoRoute(page, `/tools/${tool.slug}`);
      await primePage(page);
      await page.screenshot({ path: join(screenshotDir, `desktop-tool-${tool.slug}.png`), fullPage: true });
    }
    await gotoRoute(page, '/guides/image-formats-explained');
    await primePage(page);
    await page.screenshot({ path: join(screenshotDir, 'desktop-guide-image-formats.png'), fullPage: true });
  });

  test('mobile screenshots of key screens', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of ['/', '/tools', '/tools/json-formatter', '/guides', '/privacy']) {
      await gotoRoute(page, route);
      const name = route === '/' ? 'home' : route.replace(/\//g, '-').replace(/^-|-$/g, '');
      await primePage(page);
      await page.screenshot({ path: join(screenshotDir, `mobile-${name}.png`), fullPage: true });
    }
  });

  test('dark theme screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await gotoRoute(page, '/');
    await page.click('[data-theme-toggle]');
    await page.waitForTimeout(200);
    await primePage(page);
    await page.screenshot({ path: join(screenshotDir, 'desktop-home-dark.png'), fullPage: true });
    await page.click('[data-theme-toggle]');
  });
});
