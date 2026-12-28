import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { PNG } from 'pngjs';
import { gotoRoute, isPng, makeImageBuffer, uploadImage } from './helpers';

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

  test('accepts HEIC input through the shared local decoder', async ({ page }) => {
    const sample = readFileSync('tests/fixtures/sample.heic');
    await page.setInputFiles('#ic-file', { name: 'iphone.heic', mimeType: 'image/heic', buffer: sample });
    await expect(page.locator('#ic-original-meta')).toContainText('iphone.heic', { timeout: 60000 });
    await expect(page.locator('#ic-original-meta')).toContainText('HEIC → JPG');
    await expect(page.locator('#ic-output-meta')).toContainText('image/jpeg');
  });

  test('shows the Batchlume CTA when the 20-file batch limit is reached', async ({ page }) => {
    const files = Array.from({ length: 20 }, (_, index) => ({
      name: `photo-${index + 1}.png`,
      mimeType: 'image/png',
      buffer: readFileSync('public/namerly/namerly-icon.png'),
    }));
    await page.setInputFiles('#ic-file', files);
    await expect(page.locator('#ic-limit-cta')).toBeVisible();
    await expect(page.locator('#ic-limit-cta')).toContainText('Use Batchlume');
    const link = page.locator('#ic-limit-cta a[data-store-app="batchlume"]');
    await expect(link).toHaveAttribute('href', /apps\.microsoft\.com\/detail\/9n7dw44s6h13/);
    await expect(link).toHaveAttribute('href', /utm_campaign=image_studio_batch_limit/);
    await expect(page.locator('#ic-limit-cta a[href="/apps/batchlume"]')).toBeVisible();
    await page.click('#ic-clear');
    await expect(page.locator('#ic-limit-cta')).toBeHidden();
  });

  test('meets a target file size and reports when it cannot', async ({ page }) => {
    const base64 = await page.evaluate(async () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 900;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('no canvas');
      const image = context.createImageData(canvas.width, canvas.height);
      for (let index = 0; index < image.data.length; index += 4) {
        image.data[index] = Math.floor(Math.random() * 256);
        image.data[index + 1] = Math.floor(Math.random() * 256);
        image.data[index + 2] = Math.floor(Math.random() * 256);
        image.data[index + 3] = 255;
      }
      context.putImageData(image, 0, 0);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.95));
      if (!blob) throw new Error('encoding failed');
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let binary = '';
      for (const byte of bytes) binary += String.fromCharCode(byte);
      return btoa(binary);
    });
    await page.setInputFiles('#ic-file', {
      name: 'photo.jpg',
      mimeType: 'image/jpeg',
      buffer: Buffer.from(base64, 'base64'),
    });
    await page.selectOption('#ic-mode', 'target');
    await page.fill('#ic-target', '100');
    await page.click('#ic-run');
    await expect(page.locator('#ic-status')).toContainText('Target met', { timeout: 30000 });
    const meta = (await page.locator('#ic-output-meta').textContent()) ?? '';
    const kb = Number(/([\d.]+) KB/.exec(meta)?.[1] ?? '0');
    expect(kb).toBeGreaterThan(0);
    expect(kb).toBeLessThanOrEqual(105);

    await page.fill('#ic-target', '5');
    await page.click('#ic-run');
    await expect(page.locator('#ic-status')).toContainText('Target not reached', { timeout: 30000 });
    await expect(page.locator('#ic-warning')).toContainText('could not be reached');
  });

  test('opens in target mode from a query parameter', async ({ page }) => {
    await gotoRoute(page, '/tools/image-compressor?target=100');
    await expect(page.locator('#ic-mode')).toHaveValue('target');
    await expect(page.locator('#ic-target')).toHaveValue('100');
  });

  test('preset landing page configures the target', async ({ page }) => {
    await gotoRoute(page, '/tools/image-compressor/100kb');
    await expect(page.locator('h1')).toContainText('100 KB');
    await expect(page.locator('#ic-mode')).toHaveValue('target');
    await expect(page.locator('#ic-target')).toHaveValue('100');
  });

  test('offers JPEG output with an explicit background', async ({ page }) => {
    await uploadImage(page, '#ic-file', { width: 200, height: 120, mime: 'image/png', transparent: true });
    await expect(page.locator('#ic-original-meta')).toContainText('200×120');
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

  test('runs the resize/format/compress/strip-EXIF pipeline in one session', async ({ page }) => {
    await uploadImage(page, '#ic-file', { width: 640, height: 480, mime: 'image/png' });
    await expect(page.locator('#ic-output-meta')).toContainText('640×480');
    await page.check('#ic-resize');
    await expect(page.locator('#ic-resize-fields')).toBeVisible();
    await page.fill('#ic-width', '320');
    await page.selectOption('#ic-format', 'jpeg');
    await expect(page.locator('#ic-output-meta')).toContainText('image/jpeg');
    await page.selectOption('#ic-mode', 'target');
    await page.fill('#ic-target', '60');
    await page.click('#ic-run');
    await expect(page.locator('#ic-output-meta')).toContainText('320×240');
    await expect(page.locator('#ic-output-meta')).toContainText('image/jpeg');
    const meta = (await page.locator('#ic-output-meta').textContent()) ?? '';
    expect(Number(/([\d.]+) KB/.exec(meta)?.[1] ?? '0')).toBeLessThanOrEqual(65);
  });

  test('removes a plain connected background to transparent PNG', async ({ page }) => {
    const source = new PNG({ width: 48, height: 48 });
    for (let y = 0; y < 48; y += 1) {
      for (let x = 0; x < 48; x += 1) {
        const index = (y * 48 + x) * 4;
        const foreground = x >= 14 && x <= 33 && y >= 14 && y <= 33;
        source.data[index] = foreground ? 220 : 243;
        source.data[index + 1] = foreground ? 32 : 243;
        source.data[index + 2] = foreground ? 32 : 243;
        source.data[index + 3] = 255;
      }
    }
    await page.setInputFiles('#ic-file', {
      name: 'mascot-plain.png',
      mimeType: 'image/png',
      buffer: PNG.sync.write(source),
    });
    await expect(page.locator('#ic-output-panel')).toBeVisible();
    await page.selectOption('#ic-format', 'jpeg');
    await expect(page.locator('#ic-bg-field')).toBeVisible();
    await page.check('#ic-remove-bg');
    await expect(page.locator('#ic-format')).toHaveValue('png');
    await expect(page.locator('#ic-remove-bg-fields')).toBeVisible();
    await page.click('#ic-run');

    await expect
      .poll(
        async () =>
          page.locator('#ic-output-preview').evaluate(async (image) => {
            const blob = await fetch((image as HTMLImageElement).src).then((response) => response.blob());
            const bitmap = await createImageBitmap(blob);
            const canvas = document.createElement('canvas');
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            const context = canvas.getContext('2d');
            if (!context) return -1;
            context.drawImage(bitmap, 0, 0);
            return context.getImageData(0, 0, 1, 1).data[3] ?? -1;
          }),
        { timeout: 15000 },
      )
      .toBe(0);

    const center = await page.locator('#ic-output-preview').evaluate(async (image) => {
      const blob = await fetch((image as HTMLImageElement).src).then((response) => response.blob());
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const context = canvas.getContext('2d');
      if (!context) return null;
      context.drawImage(bitmap, 0, 0);
      return Array.from(context.getImageData(24, 24, 1, 1).data);
    });
    expect(center?.[3]).toBe(255);
    expect(center?.[0]).toBeGreaterThan(180);
    expect(center?.[1]).toBeLessThan(80);

    const downloadPromise = page.waitForEvent('download');
    await page.click('#ic-download');
    const download = await downloadPromise;
    const path = await download.path();
    if (path) {
      const bytes = readFileSync(path);
      expect(isPng(bytes)).toBe(true);
      const output = PNG.sync.read(bytes);
      expect(output.data[3]).toBe(0);
      const centerIndex = (24 * output.width + 24) * 4;
      expect(output.data[centerIndex + 3]).toBe(255);
    }
  });

  test('processes multiple images in the merged pipeline and downloads a ZIP', async ({ page }) => {
    const files = await Promise.all([
      makeImageBuffer(page, { width: 160, height: 120, mime: 'image/png' }),
      makeImageBuffer(page, { width: 120, height: 160, mime: 'image/jpeg' }),
    ]);
    await page.setInputFiles('#ic-file', files);
    await expect(page.locator('#ic-batch-panel')).toBeVisible();
    await expect(page.locator('.image-batch-row')).toHaveCount(2);
    await expect(page.locator('#ic-batch-meta')).toContainText('2 files');
    await expect(page.locator('#ic-status')).toContainText('Processed 2 images', { timeout: 20000 });
    const downloadPromise = page.waitForEvent('download');
    await page.click('#ic-batch-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('tinkerfern-pipeline-2.zip');
    const path = await download.path();
    if (path) {
      const { unzipSync } = await import('fflate');
      const { readFileSync } = await import('node:fs');
      expect(Object.keys(unzipSync(readFileSync(path)))).toHaveLength(2);
    }
  });

  test('redirects legacy image-resizer URL into resize mode', async ({ page }) => {
    await page.goto('/tools/image-resizer', { waitUntil: 'domcontentloaded' });
    await page.waitForURL(/\/tools\/image-compressor\?mode=resize$/, { timeout: 10000 });
    await expect(page.locator('#ic-resize')).toBeChecked();
    await expect(page.locator('#ic-format')).toHaveValue('png');

    await uploadImage(page, '#ic-file', { width: 400, height: 200, mime: 'image/png' });
    await page.fill('#ic-width', '200');
    await expect(page.locator('#ic-height')).toHaveValue('100');
    await page.click('#ic-run');
    await expect(page.locator('#ic-output-meta')).toContainText('200×100');
    await expect(page.locator('#ic-output-meta')).toContainText('image/png');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#ic-download');
    expect((await downloadPromise).suggestedFilename()).toMatch(/\.png$/);
  });

  test('supports resize presets, cover fit and invalid dimension feedback', async ({ page }) => {
    await uploadImage(page, '#ic-file', { width: 400, height: 200, mime: 'image/png' });
    await page.check('#ic-resize');
    await page.selectOption('#ic-resize-preset', '1080x1080');
    await expect(page.locator('#ic-width')).toHaveValue('1080');
    await expect(page.locator('#ic-height')).toHaveValue('1080');
    await page.selectOption('#ic-fit', 'cover');
    await page.click('#ic-run');
    await expect(page.locator('#ic-output-meta')).toContainText('1080×1080');

    await page.uncheck('#ic-lock');
    await page.fill('#ic-width', '0');
    await page.click('#ic-run');
    await expect(page.locator('#ic-resize-error')).toContainText('at least 1');
  });

  test('redirects legacy image-converter URL into convert mode and converts formats', async ({ page }) => {
    await page.goto('/tools/image-converter', { waitUntil: 'domcontentloaded' });
    await page.waitForURL(/\/tools\/image-compressor\?mode=convert$/, { timeout: 10000 });
    await uploadImage(page, '#ic-file', { width: 240, height: 160, mime: 'image/png' });
    await expect(page.locator('#ic-output-meta')).toContainText('image/webp');

    await page.selectOption('#ic-format', 'jpeg');
    await expect(page.locator('#ic-bg-field')).toBeVisible();
    await expect(page.locator('#ic-output-meta')).toContainText('image/jpeg');
    const downloadPromise = page.waitForEvent('download');
    await page.click('#ic-download');
    expect((await downloadPromise).suggestedFilename()).toMatch(/\.jpg$/);
  });

  test('rejects SVG input in the merged converter and redirects legacy batch URLs', async ({ page }) => {
    await page.goto('/tools/image-converter', { waitUntil: 'domcontentloaded' });
    await page.waitForURL(/\/tools\/image-compressor\?mode=convert$/, { timeout: 10000 });
    await page.setInputFiles('#ic-file', {
      name: 'icon.svg',
      mimeType: 'image/svg+xml',
      buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'),
    });
    await expect(page.locator('#ic-status')).toContainText('Unsupported file');

    await page.goto('/tools/batch-image-compressor', { waitUntil: 'domcontentloaded' });
    await page.waitForURL(/\/tools\/image-compressor\?mode=batch$/, { timeout: 10000 });
    await expect(page.locator('#ic-format')).toHaveValue('jpeg');
    const files = await Promise.all([
      makeImageBuffer(page, { width: 160, height: 120, mime: 'image/png' }),
      makeImageBuffer(page, { width: 120, height: 160, mime: 'image/jpeg' }),
    ]);
    await page.setInputFiles('#ic-file', files);
    await expect(page.locator('.image-batch-row')).toHaveCount(2);
    await expect(page.locator('#ic-status')).toContainText('Processed 2 images', { timeout: 20000 });
    await expect(page.locator('#ic-batch-download')).toBeEnabled();
  });
});
