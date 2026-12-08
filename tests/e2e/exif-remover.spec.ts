import { expect, test } from '@playwright/test';
import { gotoRoute, uploadImage } from './helpers';

test.describe('EXIF Metadata Viewer & Remover', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/exif-remover');
  });

  test('shows a preview and downloads a clean image', async ({ page }) => {
    await uploadImage(page, '#ex-file', { width: 120, height: 90, mime: 'image/jpeg' });
    await expect(page.locator('#ex-panel')).toBeVisible();
    await expect(page.locator('#ex-meta')).toContainText('120×90');
    await expect(page.locator('#ex-status')).toContainText(/metadata|re-encode/i);
    const downloadPromise = page.waitForEvent('download');
    await page.click('#ex-strip');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('fixture-clean.jpg');
    const path = await download.path();
    if (path) {
      const bytes = (await import('node:fs')).readFileSync(path);
      expect(bytes.length).toBeGreaterThan(100);
    }
  });

  test('reports no metadata for a generated PNG', async ({ page }) => {
    await uploadImage(page, '#ex-file', { width: 60, height: 60, mime: 'image/png' });
    await expect(page.locator('#ex-empty-meta')).toBeVisible();
    await expect(page.locator('#ex-count')).toHaveText('0 fields');
    await expect(page.locator('#ex-strip')).toBeEnabled();
  });

  test('rejects a non-image and clears', async ({ page }) => {
    await page.setInputFiles('#ex-file', {
      name: 'fake.png',
      mimeType: 'image/png',
      buffer: Buffer.from('not an image'),
    });
    await expect(page.locator('#ex-status')).toContainText(/image|decode|unsupported/i);
    await expect(page.locator('#ex-panel')).toBeHidden();

    await uploadImage(page, '#ex-file', { width: 40, height: 40 });
    await page.click('#ex-clear');
    await expect(page.locator('#ex-panel')).toBeHidden();
  });
});
