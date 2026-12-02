import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { gotoRoute, uploadImage } from './helpers';

test.describe('JPG to PDF', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/jpg-to-pdf');
  });

  test('builds a PDF from two images and downloads it', async ({ page }) => {
    await uploadImage(page, '#jp-file', { width: 320, height: 240, mime: 'image/jpeg' });
    await uploadImage(page, '#jp-file', { width: 240, height: 320, mime: 'image/png' });
    await expect(page.locator('#jp-total')).toContainText('2 images');
    await expect(page.locator('#jp-list')).toContainText('320×240');

    await page.click('#jp-create');
    await expect(page.locator('#jp-status')).toContainText('PDF created with 2 pages');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#jp-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('images.pdf');
    const path = await download.path();
    if (path) {
      const bytes = readFileSync(path);
      expect(bytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
      expect(bytes.length).toBeGreaterThan(1000);
    }
  });

  test('supports fit-to-image with no margin', async ({ page }) => {
    await uploadImage(page, '#jp-file', { width: 200, height: 100, mime: 'image/png' });
    await page.selectOption('#jp-page', 'fit');
    await page.selectOption('#jp-margin', 'none');
    await page.click('#jp-create');
    await expect(page.locator('#jp-status')).toContainText('1 page');
    await expect(page.locator('#jp-download')).toBeEnabled();
    await page.selectOption('#jp-page', 'a4');
    await expect(page.locator('#jp-download')).toBeDisabled();
    await expect(page.locator('#jp-status')).toContainText('Layout changed');
  });

  test('rejects a non-image file and clears state', async ({ page }) => {
    await page.setInputFiles('#jp-file', {
      name: 'not-an-image.png',
      mimeType: 'image/png',
      buffer: Buffer.from('this is not an image'),
    });
    await expect(page.locator('#jp-status')).toContainText('not-an-image.png');
    await expect(page.locator('#jp-empty')).toBeVisible();

    await uploadImage(page, '#jp-file', { width: 120, height: 120, mime: 'image/png' });
    await page.click('#jp-clear');
    await expect(page.locator('#jp-empty')).toBeVisible();
    await expect(page.locator('#jp-create')).toBeDisabled();
  });
});
