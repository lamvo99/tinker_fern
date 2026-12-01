import { expect, test } from '@playwright/test';
import { gotoRoute, isPng, uploadImage } from './helpers';

test.describe('Image Resizer', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/image-resizer');
  });

  test('resizes to exact dimensions and downloads a valid PNG', async ({ page }) => {
    await uploadImage(page, '#ir-file', { width: 400, height: 200, mime: 'image/png' });
    await expect(page.locator('#ir-original-meta')).toContainText('400×200');
    await page.fill('#ir-width', '200');
    await page.fill('#ir-height', '100');
    await page.click('#ir-run');
    await expect(page.locator('#ir-output-summary')).toContainText('200×100');
    await expect(page.locator('#ir-output-meta')).toContainText('image/png');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#ir-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('200x100.png');
    const path = await download.path();
    if (path) {
      const { readFileSync } = await import('node:fs');
      expect(isPng(readFileSync(path))).toBe(true);
    }
  });

  test('keeps aspect ratio when locked', async ({ page }) => {
    await uploadImage(page, '#ir-file', { width: 400, height: 200, mime: 'image/png' });
    await page.fill('#ir-width', '100');
    await expect(page.locator('#ir-height')).toHaveValue('50');
  });

  test('applies presets and cover mode', async ({ page }) => {
    await uploadImage(page, '#ir-file', { width: 400, height: 200, mime: 'image/png' });
    await page.selectOption('#ir-preset', '1080x1080');
    await expect(page.locator('#ir-width')).toHaveValue('1080');
    await expect(page.locator('#ir-height')).toHaveValue('1080');
    await page.selectOption('#ir-fit', 'cover');
    await page.click('#ir-run');
    await expect(page.locator('#ir-output-summary')).toContainText('1080×1080');
  });

  test('rejects invalid dimensions', async ({ page }) => {
    await uploadImage(page, '#ir-file', { width: 400, height: 200, mime: 'image/png' });
    await page.locator('#ir-lock').uncheck();
    await page.fill('#ir-width', '0');
    await page.click('#ir-run');
    await expect(page.locator('#ir-error')).toContainText('at least 1');
  });

  test('resets the workbench', async ({ page }) => {
    await uploadImage(page, '#ir-file', { width: 200, height: 200 });
    await page.click('#ir-clear');
    await expect(page.locator('#ir-original-preview')).toBeHidden();
    await expect(page.locator('#ir-output-panel')).toBeHidden();
    await expect(page.locator('#ir-run')).toBeDisabled();
    await expect(page.locator('#ir-download')).toBeDisabled();
  });
});
