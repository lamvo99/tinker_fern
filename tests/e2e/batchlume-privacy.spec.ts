import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

const sections: Array<[string, RegExp]> = [
  ['introduction', /1\. Introduction and Scope/i],
  ['identification', /2\. Developer and Application Identification/i],
  ['information', /3\. Information Batchlume Processes/i],
  ['local-processing', /4\. Local Image Processing and File Storage/i],
  ['uploads', /5\. Uploads and External Servers/i],
  ['microsoft-store', /6\. Microsoft Store Purchases and Licensing/i],
  ['third-parties', /7\. Third-Party Services and Dependencies/i],
  ['diagnostics', /8\. Diagnostics, Crash Reports and Analytics/i],
  ['retention', /9\. Data Retention and Deletion/i],
  ['childrens-privacy', /10\. Children.s Privacy/i],
  ['security', /11\. Security/i],
  ['changes', /12\. Changes to This Privacy Policy/i],
  ['contact', /13\. Contact Information/i],
];

test.describe('Batchlume privacy policy', () => {
  test('publishes the required route, metadata, sections and local-first facts', async ({ page }) => {
    await gotoRoute(page, '/privacy/batchlume');

    await expect(page).toHaveTitle('Batchlume Privacy Policy | TinkerFern');
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.length ?? 0).toBeGreaterThanOrEqual(110);
    expect(description?.length ?? 0).toBeLessThanOrEqual(160);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://www.tinkerfern.work/privacy/batchlume',
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index/);
    await expect(page.locator('h1')).toHaveText('Batchlume Privacy Policy');
    await expect(page.locator('main')).toContainText('Effective date: December 21, 2026');

    for (const [id, label] of sections) {
      const heading = page.locator(`h2#${id}`);
      await expect(heading, id).toBeVisible();
      await expect(heading, id).toHaveText(label);
    }

    const text = await page.locator('main').innerText();
    for (const expected of [
      'Batchlume — Batch Image Studio',
      'XingZhuang.Batchlume',
      'XingZhuang',
      'Windows 10 and Windows 11',
      'processes images locally',
      'does not upload your images',
      'no Batchlume backend',
      '%APPDATA%\\Batchlume\\Batchlume',
      'pixora.db',
      'do not include image pixel data',
      'up to 30 days',
      'Batchlume.Pro.Lifetime',
      'Microsoft Store',
      'does not include analytics, telemetry',
      'latest 20 batch records',
      'up to 500',
      'Clear history',
      'never deletes source images',
      'Windows Imaging Component',
      'Open-source licences',
    ]) {
      expect(text, expected).toContain(expected);
    }
    expect(text).not.toMatch(/TODO|PLACEHOLDER|OWNER TO SUPPLY|example\.com|your-monitored-inbox/i);
    await expect(page.locator('main a[href="/privacy"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/contact"]').first()).toBeVisible();
    await expect(page.locator('main a[href="https://privacy.microsoft.com/privacystatement"]').first()).toBeVisible();
  });

  test('table of contents links resolve to all thirteen sections', async ({ page }) => {
    await gotoRoute(page, '/privacy/batchlume');
    const links = page.locator('aside.article-aside .toc a');
    await expect(links).toHaveCount(13);
    for (const link of await links.all()) {
      const href = await link.getAttribute('href');
      expect(href).toMatch(/^#/);
      const id = href?.slice(1) ?? '';
      await expect(page.locator(`h2#${id}`)).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
    }
  });

  test('structured data is valid WebPage and BreadcrumbList JSON-LD without invented claims', async ({ page }) => {
    await gotoRoute(page, '/privacy/batchlume');
    const items = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? '{}') as { '@type'?: string }));
    expect(items.map((item) => item['@type'])).toContain('WebPage');
    expect(items.map((item) => item['@type'])).toContain('BreadcrumbList');
    const html = await page.content();
    expect(html).not.toContain('aggregateRating');
    expect(html).not.toContain('reviewCount');
  });

  test('is linked from the website privacy page and footer', async ({ page }) => {
    await gotoRoute(page, '/privacy');
    await expect(page.locator('main a[href="/privacy/batchlume"]').first()).toBeVisible();
    await expect(page.locator('footer a[href="/privacy/batchlume"]')).toBeVisible();
  });

  test('is responsive without horizontal overflow', async ({ page }) => {
    for (const viewport of [
      { width: 320, height: 640 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1366, height: 900 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(viewport);
      await gotoRoute(page, '/privacy/batchlume');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `overflow at ${viewport.width}px`).toBeLessThanOrEqual(1);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('main .table-wrap').first()).toBeVisible();
    }
  });
});
