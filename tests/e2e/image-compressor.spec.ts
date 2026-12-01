import { expect, test } from '@playwright/test';
import { gotoRoute, isPng, uploadImage } from './helpers';

test.describe('Image Compressor', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/image-compressor');
  });

  test('compresses an uploaded PNG and downloads a valid file', async ({ page }) => {
    await uploadImage(page, '#ic-file', { width: 320, height: 240, mime: 'image/png' });
    await expect(page.locator('#ic-original-meta')).toContainText('320×240');
    await expect(page.locator('#ic-output-panel')).toBeVisible();
    await expect(page.locator('#ic-output-meta')).toContainText('PNG');
    await expect(page.locator('#ic-savings')).toContainText(/smaller|larger/);

    const downloadPromise = page.waitForEvent('download');
    await page.click('#ic-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('compressed');
    const path = await download.path();
    if (path) {
      const { readFileSync } = await import('node:fs');
      expect(isPng(readFileSync(path))).toBe(true);
    }
  });

  test('rejects a non-image renamed as an image', async ({ page }) => {
    await page.setInputFiles('#ic-file', {
      name: 'not-an-image.png',
      mimeType: 'image/png',
      buffer: Buffer.from('this is not an image'),
    });
    await expect(page.locator('#ic-status')).toContainText('Unsupported file');
    await expect(page.locator('#ic-download')).toBeDisabled();
  });

  test('offers JPEG output with an explicit background', async ({ page }) => {
    await uploadImage(page, '#ic-file', { width: 200, height: 120, mime: 'image/png', transparent: true });
    await page.selectOption('#ic-format', 'jpeg');
    await expect(page.locator('#ic-bg-field')).toBeVisible();
    await expect(page.locator('#ic-output-meta')).toContainText('image/jpeg');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#ic-download');
    expect((await downloadPromise).suggestedFilename()).toMatch(/\.jpg$/);
  });

  test('resets and releases the preview', async ({ page }) => {
    await uploadImage(page, '#ic-file', { width: 120, height: 90 });
    await page.click('#ic-clear');
    await expect(page.locator('#ic-original-preview')).toBeHidden();
    await expect(page.locator('#ic-output-panel')).toBeHidden();
    await expect(page.locator('#ic-download')).toBeDisabled();
    await expect(page.locator('#ic-original-meta')).toHaveText('');
  });
});
