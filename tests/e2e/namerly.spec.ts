import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

const STORE_URL = 'https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US';

const namerlyGuides = [
  '/guides/namerly-getting-started',
  '/guides/how-to-rename-multiple-files-in-windows',
  '/guides/how-to-rename-files-with-sequential-numbers',
  '/guides/how-to-rename-photo-files-in-bulk',
  '/guides/how-to-avoid-file-renaming-conflicts',
  '/guides/namerly-free-vs-pro',
];
const comparePath = '/compare/namerly-vs-other-batch-file-renamers';

test.describe('Namerly content cluster', () => {
  test('product page presents verified features, pricing, screenshots and Store CTA', async ({ page }) => {
    await gotoRoute(page, '/apps/namerly');

    await expect(page).toHaveTitle('Namerly — Safe Batch File Renamer for Windows | TinkerFern');
    await expect(page.locator('h1')).toContainText('Namerly — safe batch file renaming for Windows');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://www.tinkerfern.work/apps/namerly',
    );

    const storeLinks = page.locator(`main a[href^="${STORE_URL}"]`);
    expect(await storeLinks.count()).toBeGreaterThanOrEqual(2);
    for (const link of await storeLinks.all()) {
      const href = (await link.getAttribute('href')) ?? '';
      expect(new URL(href).searchParams.get('utm_campaign')).toMatch(/^namerly_/);
    }
    for (const link of await storeLinks.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
    await expect(page.locator('main')).not.toContainText(/fake download|download\.exe|\.msix/i);

    const mainText = await page.locator('main').innerText();
    expect(mainText).toContain('US$4.99');
    expect(mainText).toContain('one-time');
    expect(mainText).toContain('not a subscription');
    expect(mainText).toContain('200 ready files');
    expect(mainText).toContain('5 simple presets');
    expect(mainText).toContain('last 10 resolved batches');
    expect(mainText).toContain('does not rename folders');
    expect(mainText).not.toMatch(/TODO|PLACEHOLDER|lorem ipsum/i);

    // All four real screenshots load with alt text and intrinsic dimensions.
    const shots = page.locator('.product-gallery img');
    expect(await shots.count()).toBe(4);
    for (const shot of await shots.all()) {
      await expect(shot).toHaveAttribute('alt', /Namerly/);
      await expect(shot).toHaveAttribute('width', '1600');
      await expect(shot).toHaveAttribute('height', '900');
      await shot.scrollIntoViewIfNeeded();
      await expect.poll(() => shot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }

    const schemas = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? '{}') as { '@type'?: string }));
    const types = schemas.map((entry) => entry['@type']);
    expect(types).toContain('SoftwareApplication');
    expect(types).toContain('FAQPage');
    expect(types).toContain('BreadcrumbList');
    const html = await page.content();
    expect(html).not.toContain('aggregateRating');
    expect(html).not.toContain('reviewCount');
  });

  test('apps directory is indexable and links to the Namerly product page', async ({ page }) => {
    await gotoRoute(page, '/apps');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index/);
    await expect(page.locator('main a[href="/apps/namerly"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/apps/namerly"]').first()).toContainText('Namerly');
    await expect(page.locator('header a[href="/apps"]')).toBeVisible();
    await expect(page.locator('footer a[href="/apps/namerly"]')).toBeVisible();
  });

  test('homepage introduces Namerly with product, guide and comparison links', async ({ page }) => {
    await gotoRoute(page, '/');
    await expect(page.locator('#namerly-heading')).toContainText('rename files in bulk');
    await expect(page.locator('main a[href="/apps/namerly"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/guides/namerly-getting-started"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/compare/namerly-vs-other-batch-file-renamers"]').first()).toBeVisible();
    const image = page.locator('.home-product-media img');
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  });

  test('getting started guide explains real UI, tutorial, conflicts, undo and Free/Pro', async ({ page }) => {
    await gotoRoute(page, '/guides/namerly-getting-started');
    await expect(page.locator('h1')).toContainText('Namerly getting started');
    const mainText = await page.locator('main').innerText();
    for (const expected of [
      'Microsoft Store',
      'Rename',
      'History',
      'Presets',
      'Add files',
      'IMG_001.jpg',
      'Vacation_001.jpg',
      'Apply rename',
      'Conflict',
      'Undo batch',
      '200 ready files',
      'US$4.99',
    ]) {
      expect(mainText).toContain(expected);
    }
    await expect(page.locator('main a[href="/apps/namerly"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/guides/namerly-free-vs-pro"]').first()).toBeVisible();
    await expect(page.locator('aside[aria-label="Namerly for Windows"]')).toBeVisible();
  });

  test('all supporting guides render with unique metadata, product links and Store CTA', async ({ page }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const route of namerlyGuides) {
      await gotoRoute(page, route);
      const title = await page.title();
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(title, route).toBeTruthy();
      expect(description, route).toBeTruthy();
      expect(titles.has(title), route).toBe(false);
      expect(descriptions.has(description ?? ''), route).toBe(false);
      titles.add(title);
      descriptions.add(description ?? '');
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('article.prose')).toBeVisible();
      await expect(page.locator('main a[href="/apps/namerly"]').first()).toBeVisible();
      await expect(page.locator(`main a[href^="${STORE_URL}"]`).first()).toBeVisible();
      if (route !== '/guides/namerly-getting-started') {
        await expect(page.locator('aside[aria-label="Namerly for Windows"]')).toBeVisible();
      }
    }
  });

  test('comparison article names all tools, cites sources and avoids fabricated ratings', async ({ page }) => {
    await gotoRoute(page, comparePath);
    await expect(page.locator('h1')).toContainText('Namerly vs Bulk Rename Utility');
    await expect(page).toHaveTitle('Namerly vs Other Batch File Renamers | TinkerFern');
    const mainText = await page.locator('main').innerText();
    for (const expected of [
      'Bulk Rename Utility',
      'Advanced Renamer',
      'PowerRename',
      'US$4.99',
      'one-time',
      'Not clearly documented',
      '21 December 2026',
    ]) {
      expect(mainText).toContain(expected);
    }
    expect(mainText).not.toMatch(/aggregate rating|out of 5 stars|review count/i);
    const links = await page
      .locator('article.prose a[href^="https://"]')
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
    for (const expectedUrl of [
      'https://www.bulkrenameutility.co.uk/',
      'https://www.bulkrenameutility.co.uk/Features.php',
      'https://www.bulkrenameutility.co.uk/Buy.php',
      'https://www.advancedrenamer.com/',
      'https://www.advancedrenamer.com/compare',
      'https://www.advancedrenamer.com/user_guide/name_collision_rules',
      'https://www.advancedrenamer.com/user_guide/undo_batch',
      'https://learn.microsoft.com/en-us/windows/powertoys/powerrename',
    ]) {
      expect(links, expectedUrl).toContain(expectedUrl);
    }
    await expect(page.locator('main a[href="/apps/namerly"]').first()).toBeVisible();
    await expect(page.locator('aside[aria-label="Namerly for Windows"]')).toBeVisible();
  });

  test('new content is responsive and shows no horizontal overflow', async ({ page }) => {
    const routes = ['/apps/namerly', '/guides/namerly-getting-started', '/guides/namerly-free-vs-pro', comparePath];
    for (const viewport of [
      { width: 320, height: 640 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1366, height: 768 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(viewport);
      for (const route of routes) {
        await gotoRoute(page, route);
        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(metrics.scrollWidth, `${route} at ${viewport.width}px`).toBeLessThanOrEqual(metrics.clientWidth + 1);
      }
    }
  });
});
