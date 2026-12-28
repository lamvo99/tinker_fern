import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { gotoRoute, isJpeg, makeImageBuffer, uploadImage } from './helpers';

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

  test('cleans multiple photos as a batch and downloads a ZIP', async ({ page }) => {
    const first = await makeImageBuffer(page, { width: 120, height: 90, mime: 'image/jpeg' });
    const second = await makeImageBuffer(page, { width: 90, height: 120, mime: 'image/png' });
    await page.setInputFiles('#ex-file', [
      { ...first, name: 'photo-one.jpg' },
      { ...second, name: 'photo-two.png' },
    ]);
    await expect(page.locator('#ex-batch-panel')).toBeVisible();
    await expect(page.locator('.exif-batch-row')).toHaveCount(2);
    await expect(page.locator('#ex-batch-meta')).toContainText('2 photos');
    await expect(page.locator('#ex-batch-download')).toBeEnabled();

    const [download] = await Promise.all([page.waitForEvent('download'), page.click('#ex-batch-download')]);
    expect(download.suggestedFilename()).toBe('tinkerfern-clean-photos-2.zip');
    const path = await download.path();
    if (path) {
      const { unzipSync } = await import('fflate');
      const entries = unzipSync(readFileSync(path));
      expect(Object.keys(entries).sort()).toEqual(['photo-one-clean.jpg', 'photo-two-clean.png']);
      expect(isJpeg(Buffer.from(entries['photo-one-clean.jpg']!))).toBe(true);
    }
  });

  test('strips EXIF without recompressing JPEG pixels', async ({ page }) => {
    const base = await makeImageBuffer(page, { width: 80, height: 60, mime: 'image/jpeg' });
    // Insert an APP1 EXIF segment carrying an Orientation tag (value 6) and a secret comment marker.
    const tiff = Buffer.from([
      0x4d, 0x4d, 0x00, 0x2a, 0x00, 0x00, 0x00, 0x08, 0x00, 0x01, 0x01, 0x12, 0x00, 0x03, 0x00, 0x00, 0x00, 0x01,
      0x00, 0x06, 0x00, 0x00,
    ]);
    const exifPayload = Buffer.concat([Buffer.from('Exif\0\0', 'binary'), tiff]);
    const app1 = Buffer.alloc(4 + exifPayload.length);
    app1.writeUInt16BE(0xffe1, 0);
    app1.writeUInt16BE(exifPayload.length + 2, 2);
    exifPayload.copy(app1, 4);
    const commentPayload = Buffer.from('secret comment', 'ascii');
    const comment = Buffer.alloc(4 + commentPayload.length);
    comment.writeUInt16BE(0xfffe, 0);
    comment.writeUInt16BE(commentPayload.length + 2, 2);
    commentPayload.copy(comment, 4);
    const withExif = Buffer.concat([base.buffer.subarray(0, 2), app1, comment, base.buffer.subarray(2)]);
    await page.setInputFiles('#ex-file', { name: 'oriented.jpg', mimeType: 'image/jpeg', buffer: withExif });
    await expect(page.locator('#ex-count')).toHaveText('1 field');
    await expect(page.locator('#ex-list')).toContainText('Orientation');
    const [download] = await Promise.all([page.waitForEvent('download'), page.click('#ex-strip')]);
    expect(download.suggestedFilename()).toBe('oriented-clean.jpg');
    const path = await download.path();
    if (path) {
      const bytes = readFileSync(path);
      expect(isJpeg(bytes)).toBe(true);
      expect(bytes.includes(Buffer.from('Exif\0\0', 'binary'))).toBe(true);
      expect(bytes.includes(Buffer.from('secret'))).toBe(false);
      // Baseline JPEG scan data should be unchanged apart from the removed metadata segment.
      const originalScan = base.buffer.subarray(base.buffer.indexOf(Buffer.from([0xff, 0xda])));
      const outputScan = bytes.subarray(bytes.indexOf(Buffer.from([0xff, 0xda])));
      expect(outputScan.equals(originalScan)).toBe(true);
      // Minimal orientation EXIF survives, but camera/GPS blocks do not.
      expect(bytes.length).toBeLessThan(base.buffer.length + app1.length + comment.length);
    }
  });
});
