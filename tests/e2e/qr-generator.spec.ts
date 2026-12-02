import { expect, test } from '@playwright/test';
import { gotoRoute, isPng } from './helpers';

test.describe('QR Code Generator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/qr-generator');
  });

  test('generates a PNG and SVG for a URL', async ({ page }) => {
    await page.fill('#qr-url', 'https://example.com/tools');
    await page.click('#qr-generate');
    await expect(page.locator('#qr-preview')).toBeVisible();
    await expect(page.locator('#qr-meta')).toContainText('512×512');

    const pngPromise = page.waitForEvent('download');
    await page.click('#qr-download-png');
    const png = await pngPromise;
    expect(png.suggestedFilename()).toBe('qr-code.png');
    const path = await png.path();
    if (path) {
      const { readFileSync } = await import('node:fs');
      expect(isPng(readFileSync(path))).toBe(true);
      const jsQR = (await import('jsqr')).default;
      const { PNG } = await import('pngjs');
      const image = PNG.sync.read(readFileSync(path));
      const decoded = jsQR(new Uint8ClampedArray(image.data), image.width, image.height);
      expect(decoded?.data).toBe('https://example.com/tools');
    }

    const svgPromise = page.waitForEvent('download');
    await page.click('#qr-download-svg');
    const svg = await svgPromise;
    expect(svg.suggestedFilename()).toBe('qr-code.svg');
  });

  test('rejects an invalid URL and an empty payload', async ({ page }) => {
    await page.fill('#qr-url', 'javascript:alert(1)');
    await page.click('#qr-generate');
    await expect(page.locator('#qr-error')).toContainText('http:// or https://');

    await page.fill('#qr-url', '');
    await page.click('#qr-generate');
    await expect(page.locator('#qr-error')).toContainText('Enter a URL');
  });

  test('generates Wi-Fi codes and clears the secret', async ({ page }) => {
    await page.click('[data-qr-mode="wifi"]');
    await page.fill('#qr-ssid', 'Café;Guest');
    await page.fill('#qr-wifi-password', 'p:a,s"s');
    await page.click('#qr-generate');
    await expect(page.locator('#qr-preview')).toBeVisible();

    await page.click('#qr-clear');
    await expect(page.locator('#qr-preview')).toBeHidden();
    await expect(page.locator('#qr-ssid')).toHaveValue('');
    await expect(page.locator('#qr-download-png')).toBeDisabled();
  });

  test('blocks indistinguishable module and background colors', async ({ page }) => {
    await page.fill('#qr-url', 'https://example.com');
    await page.locator('#qr-fg').evaluate((element) => {
      const input = element as HTMLInputElement;
      input.value = '#ffffff';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.locator('#qr-bg').evaluate((element) => {
      const input = element as HTMLInputElement;
      input.value = '#fefefe';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.click('#qr-generate');
    await expect(page.locator('#qr-status')).toContainText('too similar');
    await expect(page.locator('#qr-preview')).toBeHidden();
  });
});
