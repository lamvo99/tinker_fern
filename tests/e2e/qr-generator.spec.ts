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

  test('supports contact/WhatsApp payloads, local QR decoding and CSV batch ZIP', async ({ page }) => {
    await page.click('[data-qr-mode="whatsapp"]');
    await page.fill('#qr-whatsapp-phone', '+84 912 345 678');
    await page.fill('#qr-whatsapp-message', 'hello');
    await page.click('#qr-generate');
    await expect(page.locator('#qr-preview')).toBeVisible();
    await expect(page.locator('#qr-status')).toContainText('QR code generated');

    const pngPromise = page.waitForEvent('download');
    await page.click('#qr-download-png');
    const pngDownload = await pngPromise;
    const pngPath = await pngDownload.path();
    if (pngPath) {
      const { readFileSync } = await import('node:fs');
      const { PNG } = await import('pngjs');
      const pngBytes = readFileSync(pngPath);
      const image = PNG.sync.read(pngBytes);
      const jsQR = (await import('jsqr')).default;
      const decoded = jsQR(new Uint8ClampedArray(image.data), image.width, image.height);
      expect(decoded?.data).toBe('https://wa.me/84912345678?text=hello');
      await page.setInputFiles('#qr-decode-file', {
        name: 'qr-download.png',
        mimeType: 'image/png',
        buffer: pngBytes,
      });
      await expect(page.locator('#qr-decode-result')).toContainText('https://wa.me/84912345678?text=hello');
    }

    await page.locator('#qr-batch-panel summary').click();
    await page.fill('#qr-batch-input', 'first,https://example.com/a\nsecond,https://example.com/b');
    const zipPromise = page.waitForEvent('download');
    await page.click('#qr-batch-run');
    const zip = await zipPromise;
    expect(zip.suggestedFilename()).toBe('qr-batch.zip');
    await expect(page.locator('#qr-batch-status')).toContainText('Created ZIP with 2 PNG codes');
  });
});
