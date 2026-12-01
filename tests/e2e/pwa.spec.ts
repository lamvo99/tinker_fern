import { expect, test } from '@playwright/test';
import { gotoRoute, makeImageBuffer } from './helpers';

test.describe('PWA and offline support', () => {
  test('manifest is valid and icons exist', async ({ page, request }) => {
    const response = await request.get('/manifest.webmanifest');
    expect(response.ok()).toBe(true);
    const manifest = (await response.json()) as {
      name: string;
      short_name: string;
      start_url: string;
      display: string;
      icons: Array<{ src: string; sizes: string; purpose?: string }>;
    };
    expect(manifest.name).toBeTruthy();
    expect(manifest.short_name).toBeTruthy();
    expect(manifest.start_url).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.icons.some((icon) => icon.sizes === '192x192')).toBe(true);
    expect(manifest.icons.some((icon) => icon.sizes === '512x512' && icon.purpose === 'maskable')).toBe(true);

    for (const icon of manifest.icons) {
      const iconResponse = await request.get(icon.src);
      expect(iconResponse.ok(), icon.src).toBe(true);
      expect(iconResponse.headers()['content-type']).toContain('image/png');
    }
    await page.goto('/');
  });

  test('service worker registers and controls the page', async ({ page }) => {
    await gotoRoute(page, '/');
    const controlled = await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise<void>((resolve) => {
          navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), { once: true });
          setTimeout(resolve, 2000);
        });
      }
      return { scope: registration.scope, controlled: Boolean(navigator.serviceWorker.controller) };
    });
    expect(controlled.scope).toContain('localhost');
    expect(controlled.controlled).toBe(true);
  });

  test('a cached tool page works offline', async ({ page, context }) => {
    await gotoRoute(page, '/tools/json-formatter');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toContainText('JSON Formatter');

    await context.setOffline(true);
    try {
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.locator('h1')).toContainText('JSON Formatter');
      await page.fill('#json-input', '{"offline":true}');
      await page.click('#json-format');
      await expect(page.locator('#json-output')).toContainText('"offline": true');
      await expect(page.locator('#json-status')).toContainText('Formatted');
    } finally {
      await context.setOffline(false);
    }
  });

  test('an uncached route shows the offline fallback', async ({ page, context }) => {
    await gotoRoute(page, '/');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload({ waitUntil: 'domcontentloaded' });

    await context.setOffline(true);
    try {
      await page.goto('/category/security', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('h1')).toContainText('offline');
      await expect(page.locator('[data-retry]')).toBeVisible();
      await expect(page.getByRole('link', { name: 'Go to home' })).toBeVisible();
    } finally {
      await context.setOffline(false);
    }
  });

  test('the service worker cache never stores user files or secret data', async ({ page }) => {
    await gotoRoute(page, '/tools/image-compressor');
    await page.evaluate(() => navigator.serviceWorker.ready);
    const file = await makeImageBuffer(page, { width: 80, height: 60 });
    await page.setInputFiles('#ic-file', { ...file, name: 'private-image.png' });
    await expect(page.locator('#ic-output-panel')).toBeVisible();

    const cacheSummary = await page.evaluate(async () => {
      const names = await caches.keys();
      const entries: string[] = [];
      for (const name of names) {
        const cache = await caches.open(name);
        for (const request of await cache.keys()) entries.push(request.url);
      }
      return { names, entries };
    });
    expect(cacheSummary.names.some((name) => name.startsWith('tinkerfern-'))).toBe(true);
    expect(cacheSummary.entries.some((url) => url.startsWith('blob:'))).toBe(false);
    expect(cacheSummary.entries.some((url) => url.includes('private-image'))).toBe(false);
  });
});
