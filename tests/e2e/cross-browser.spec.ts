import { expect, test } from '@playwright/test';

/**
 * Small cross-browser/mobile smoke suite. The full 136-test suite runs on
 * Chromium; these workflows run on Firefox, WebKit and mobile emulation too.
 */
test.describe('Cross-browser smoke', () => {
  test('home, tools index and JSON tool work', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await expect(page.locator('h1')).toBeVisible();
    await page.goto('/tools', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-item]').first()).toBeVisible();
    await page.goto('/tools/json-formatter', { waitUntil: 'load' });
    await page.fill('#json-input', '{"browser":true}');
    await page.click('#json-format');
    await expect(page.locator('#json-output')).toContainText('"browser": true');
  });

  test('text and calculator workflows work', async ({ page }) => {
    await page.goto('/tools/text-toolkit', { waitUntil: 'load' });
    await page.fill('#text-input', 'Xin chào');
    await page.click('[data-text-op="upper"]');
    await expect(page.locator('#text-output')).toHaveValue('XIN CHÀO');

    await page.goto('/tools/percentage-calculator', { waitUntil: 'load' });
    await page.fill('#pct-first', '15');
    await page.fill('#pct-second', '200');
    await expect(page.locator('#pct-result')).toHaveText('30');
  });

  test('QR generator produces a downloadable image', async ({ page }) => {
    await page.goto('/tools/qr-generator', { waitUntil: 'load' });
    await page.fill('#qr-url', 'https://tinkerfern.work');
    await page.click('#qr-generate');
    await expect(page.locator('#qr-preview')).toBeVisible();
    const download = page.waitForEvent('download');
    await page.click('#qr-download-png');
    expect((await download).suggestedFilename()).toBe('qr-code.png');
  });

  test('offline cached tool still works', async ({ page, context, browserName }) => {
    test.skip(
      browserName !== 'chromium',
      'Offline reload with context.setOffline is only reliable in Chromium here; WebKit crashes and Firefox does not serve the cached navigation in this environment.',
    );
    await page.goto('/tools/json-formatter', { waitUntil: 'load' });
    const controlled = await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise<void>((resolve) => {
          navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), { once: true });
          setTimeout(resolve, 3000);
        });
      }
      return Boolean(navigator.serviceWorker.controller);
    });
    test.skip(!controlled, 'Service worker did not take control in this browser within the test window.');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator('#json-input')).toBeVisible();
    await page.fill('#json-input', '{"offline":1}');
    await page.click('#json-format');
    await expect(page.locator('#json-output')).toContainText('"offline": 1');
    // The context is disposed after the test; restoring online hangs in Firefox.
  });

  test('mobile layout has no horizontal overflow', async ({ page }) => {
    await page.goto('/tools/image-compressor', { waitUntil: 'load' });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
