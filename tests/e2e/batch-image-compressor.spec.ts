import { expect, test } from '@playwright/test';
import { unzipSync } from 'fflate';
import { readFileSync } from 'node:fs';
import { gotoRoute, makeImageBuffer } from './helpers';

test.describe('Batch Image Compressor', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/batch-image-compressor');
  });

  test('compresses several images and downloads a ZIP', async ({ page }) => {
    const files = await Promise.all([
      makeImageBuffer(page, { width: 160, height: 120, mime: 'image/png' }),
      makeImageBuffer(page, { width: 120, height: 160, mime: 'image/jpeg' }),
      makeImageBuffer(page, { width: 200, height: 100, mime: 'image/webp' }),
    ]);
    await page.setInputFiles('#bc-file', files);
    await expect(page.locator('#bc-total')).toContainText('3 files');
    await page.click('#bc-run');
    await expect(page.locator('#bc-status')).toContainText('Compressed 3 images', { timeout: 20000 });
    await expect(page.locator('.batch-row')).toHaveCount(3);
    await expect(page.locator('.batch-row-size').first()).toContainText('→');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#bc-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('tinkerfern-compressed-3.zip');
    const path = await download.path();
    if (path) {
      const entries = Object.keys(unzipSync(readFileSync(path)));
      expect(entries).toHaveLength(3);
      expect(entries.every((name) => name.endsWith('.jpg'))).toBe(true);
    }
  });

  test('changing quality invalidates previous results', async ({ page }) => {
    const file = await makeImageBuffer(page, { width: 80, height: 60 });
    await page.setInputFiles('#bc-file', file);
    await page.click('#bc-run');
    await expect(page.locator('#bc-download')).toBeEnabled();
    await page.locator('#bc-quality').evaluate((element) => {
      const input = element as HTMLInputElement;
      input.value = '50';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await expect(page.locator('#bc-download')).toBeDisabled();
  });

  test('rejects non-images and clears the batch', async ({ page }) => {
    await page.setInputFiles('#bc-file', {
      name: 'fake.png',
      mimeType: 'image/png',
      buffer: Buffer.from('not an image'),
    });
    await expect(page.locator('#bc-status')).toContainText('not a valid image');
    await expect(page.locator('.batch-row')).toHaveCount(0);

    const file = await makeImageBuffer(page, { width: 60, height: 60 });
    await page.setInputFiles('#bc-file', file);
    await page.click('#bc-clear');
    await expect(page.locator('.batch-row')).toHaveCount(0);
    await expect(page.locator('#bc-run')).toBeDisabled();
  });
});
