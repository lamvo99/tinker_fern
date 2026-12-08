import { expect, test } from '@playwright/test';
import { unzipSync } from 'fflate';
import { readFileSync } from 'node:fs';
import { gotoRoute, uploadImage } from './helpers';

test.describe('Favicon Generator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/favicon-generator');
  });

  test('generates ICO, PNGs, manifest and snippet in a ZIP', async ({ page }) => {
    await uploadImage(page, '#fv-file', { width: 96, height: 96, mime: 'image/png' });
    await expect(page.locator('#fv-panel')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.click('#fv-generate');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('favicon-package.zip');
    const path = await download.path();
    if (path) {
      const entries = unzipSync(readFileSync(path));
      for (const name of [
        'favicon.ico',
        'favicon-16x16.png',
        'favicon-32x32.png',
        'apple-touch-icon.png',
        'android-chrome-192x192.png',
        'android-chrome-512x512.png',
        'site.webmanifest',
        'head-snippet.html',
      ]) {
        expect(entries[name], name).toBeDefined();
      }
      expect(Array.from(entries['favicon.ico']!.subarray(0, 4))).toEqual([0, 0, 1, 0]);
      expect(new TextDecoder().decode(entries['head-snippet.html']!)).toContain('rel="manifest"');
    }
  });

  test('rejects a non-image and clears', async ({ page }) => {
    await page.setInputFiles('#fv-file', {
      name: 'fake.png',
      mimeType: 'image/png',
      buffer: Buffer.from('not an image'),
    });
    await expect(page.locator('#fv-status')).toContainText(/image|decode|unsupported/i);
    await expect(page.locator('#fv-panel')).toBeHidden();
    await uploadImage(page, '#fv-file', { width: 48, height: 48 });
    await page.click('#fv-clear');
    await expect(page.locator('#fv-panel')).toBeHidden();
  });
});
