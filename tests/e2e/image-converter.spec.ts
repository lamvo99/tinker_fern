import { expect, test } from '@playwright/test';
import { gotoRoute, isJpeg, isPng, uploadImage } from './helpers';

test.describe('Image Format Converter', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/image-converter');
  });

  test('converts PNG to JPEG with an explicit background', async ({ page }) => {
    await uploadImage(page, '#iv-file', { width: 300, height: 200, mime: 'image/png', transparent: true });
    await page.selectOption('#iv-format', 'jpeg');
    await expect(page.locator('#iv-bg-field')).toBeVisible();
    await expect(page.locator('#iv-output-meta')).toContainText('image/jpeg');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#iv-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.jpg$/);
    const path = await download.path();
    if (path) {
      const { readFileSync } = await import('node:fs');
      expect(isJpeg(readFileSync(path))).toBe(true);
    }
  });

  test('converts JPEG to PNG', async ({ page }) => {
    await uploadImage(page, '#iv-file', { width: 240, height: 160, mime: 'image/jpeg' });
    await page.selectOption('#iv-format', 'png');
    await expect(page.locator('#iv-output-meta')).toContainText('image/png');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#iv-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.png$/);
    const path = await download.path();
    if (path) {
      const { readFileSync } = await import('node:fs');
      expect(isPng(readFileSync(path))).toBe(true);
    }
  });

  test('rejects SVG and corrupt files', async ({ page }) => {
    await page.setInputFiles('#iv-file', {
      name: 'icon.svg',
      mimeType: 'image/svg+xml',
      buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'),
    });
    await expect(page.locator('#iv-status')).toContainText('Unsupported file');

    await page.setInputFiles('#iv-file', {
      name: 'fake.png',
      mimeType: 'image/png',
      buffer: Buffer.from('not really a png'),
    });
    await expect(page.locator('#iv-status')).toContainText('Unsupported file');
    await expect(page.locator('#iv-run')).toBeDisabled();
  });

  test('resets and clears output', async ({ page }) => {
    await uploadImage(page, '#iv-file', { width: 200, height: 200 });
    await page.click('#iv-clear');
    await expect(page.locator('#iv-original-preview')).toBeHidden();
    await expect(page.locator('#iv-output-panel')).toBeHidden();
    await expect(page.locator('#iv-download')).toBeDisabled();
  });
});
