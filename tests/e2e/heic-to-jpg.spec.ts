import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { unzipSync } from 'fflate';
import { gotoRoute, isJpeg } from './helpers';

const sample = readFileSync(join(process.cwd(), 'tests', 'fixtures', 'sample.heic'));

test.describe('HEIC to JPG', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/heic-to-jpg');
  });

  test('converts a real HEIC photo locally and downloads a JPG', async ({ page }) => {
    test.setTimeout(120_000);
    await page.setInputFiles('#hj-file', {
      name: 'iPhone-photo.heic',
      mimeType: 'image/heic',
      buffer: sample,
    });
    await expect(page.locator('#hj-status')).toContainText('ready');
    await expect(page.locator('#hj-convert')).toBeEnabled();
    await page.click('#hj-convert');
    await expect(page.locator('#hj-status')).toContainText('1 of 1 photo converted', { timeout: 90_000 });
    await expect(page.locator('#hj-preview-grid')).toBeVisible();
    await expect(page.locator('#hj-results-meta')).toContainText('1 of 1 converted');
    await expect(page.locator('#hj-download')).toBeEnabled();

    const [download] = await Promise.all([page.waitForEvent('download'), page.click('#hj-download')]);
    expect(download.suggestedFilename()).toBe('iPhone-photo.jpg');
    const path = await download.path();
    if (path) {
      const bytes = readFileSync(path);
      expect(isJpeg(bytes)).toBe(true);
      expect(bytes.length).toBeGreaterThan(500);
    }
  });

  test('converts a batch and downloads a ZIP with unique JPG names', async ({ page }) => {
    test.setTimeout(180_000);
    await page.setInputFiles('#hj-file', [
      { name: 'IMG_0001.HEIC', mimeType: 'image/heic', buffer: sample },
      { name: 'IMG_0002.heif', mimeType: 'image/heif', buffer: sample },
    ]);
    await expect(page.locator('#hj-results-meta')).toContainText('0 of 2 converted');
    await page.click('#hj-convert');
    await expect(page.locator('#hj-status')).toContainText('2 of 2 photos converted', { timeout: 150_000 });
    await expect(page.locator('#hj-download-all')).toBeEnabled();
    await expect(page.locator('#hj-download')).toBeDisabled();

    const [download] = await Promise.all([page.waitForEvent('download'), page.click('#hj-download-all')]);
    expect(download.suggestedFilename()).toBe('tinkerfern-heic-to-jpg-2.zip');
    const path = await download.path();
    if (path) {
      const entries = unzipSync(readFileSync(path));
      expect(Object.keys(entries).sort()).toEqual(['IMG_0001.jpg', 'IMG_0002.jpg']);
      expect(isJpeg(Buffer.from(entries['IMG_0001.jpg']!))).toBe(true);
    }
  });

  test('rejects non-HEIC files and clears state', async ({ page }) => {
    await page.setInputFiles('#hj-file', {
      name: 'not-heic.png',
      mimeType: 'image/png',
      buffer: Buffer.from('not really a png'),
    });
    await expect(page.locator('#hj-status')).toContainText(/HEIC|HEIF/i);
    await expect(page.locator('#hj-convert')).toBeDisabled();
    await page.click('#hj-clear');
    await expect(page.locator('#hj-results')).toBeHidden();
    await expect(page.locator('#hj-status')).toContainText(/Cleared/i);
  });
});
