import { expect, test, type Page } from '@playwright/test';
import { unzipSync } from 'fflate';
import { readFileSync } from 'node:fs';
import { PNG } from 'pngjs';
import { gotoRoute, uploadImage } from './helpers';

async function downloadZip(page: Page): Promise<Record<string, Uint8Array>> {
  const downloadPromise = page.waitForEvent('download');
  await page.click('#fv-generate');
  const download = await downloadPromise;
  const path = await download.path();
  if (!path) throw new Error('Download path unavailable');
  return unzipSync(readFileSync(path));
}

function pngDimensions(bytes: Uint8Array): { width: number; height: number } {
  const png = PNG.sync.read(Buffer.from(bytes));
  return { width: png.width, height: png.height };
}

function icoDirectory(bytes: Uint8Array): { count: number; sizes: number[] } {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const count = view.getUint16(4, true);
  const sizes: number[] = [];
  for (let index = 0; index < count; index += 1) {
    const width = bytes[6 + index * 16] ?? 0;
    sizes.push(width === 0 ? 256 : width);
  }
  return { count, sizes };
}

test.describe('Favicon and app icon generator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/favicon-generator');
  });

  test('generates the complete iOS + Android package with live previews', async ({ page }) => {
    test.setTimeout(120_000);
    await expect(page.locator('[data-icon-mode="mobile"]')).toHaveAttribute('aria-selected', 'true');
    await uploadImage(page, '#fv-file', { width: 96, height: 96, mime: 'image/png' });
    await expect(page.locator('#fv-panel')).toBeVisible();
    await expect(page.locator('#fv-empty')).toBeHidden();
    await expect(page.locator('[data-preview-mode="mobile"]')).toBeVisible();
    await expect(page.locator('[data-preview-mode="web"]')).toBeHidden();
    await expect(page.locator('#fv-generate')).toBeEnabled();

    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll<HTMLImageElement>('[data-preview-mode="mobile"] img')).every(
        (image) => image.complete && image.naturalWidth > 0,
      ),
    );
    const previewCount = await page.locator('[data-preview-mode="mobile"] img').count();
    expect(previewCount).toBe(5);

    // Preview format toggle switches the generated preview blobs to WebP.
    const firstPreview = page.locator('[data-preview="mobile-round"]');
    const pngSrc = await firstPreview.getAttribute('src');
    await page.click('[data-preview-format="webp"]');
    await expect.poll(async () => firstPreview.getAttribute('src')).not.toBe(pngSrc);
    const previewType = await firstPreview.evaluate(async (image) => {
      const response = await fetch((image as HTMLImageElement).src);
      return (await response.blob()).type;
    });
    expect(previewType).toBe('image/webp');
    await expect(page.locator('[data-preview-format="webp"]')).toHaveAttribute('aria-pressed', 'true');

    await page.locator('#fv-zoom').evaluate((input) => {
      (input as HTMLInputElement).value = '15';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await expect(page.locator('#fv-zoom-value')).toHaveText('+15% zoom');
    await page.fill('#fv-bg', '#336699');
    await page.fill('#fv-android-name', 'brand_icon');
    await expect(page.locator('#fv-android-name')).toHaveValue('brand_icon');
    await expect(page.locator('[data-app-label]').first()).toHaveText('brand_icon');

    const entries = await downloadZip(page);
    expect(Object.keys(entries)).toHaveLength(41);

    for (const name of [
      'android/ic_launcher-web.png',
      'android/playstore-icon.png',
      'android/mipmap-anydpi-v26/brand_icon.xml',
      'android/mipmap-anydpi-v26/brand_icon_round.xml',
      'android/values/brand_icon_background.xml',
      'android/mipmap-ldpi/brand_icon.png',
      'android/mipmap-ldpi/brand_icon_round.png',
      'android/mipmap-mdpi/brand_icon_foreground.png',
      'android/mipmap-xxxhdpi/brand_icon.png',
      'android/mipmap-xxxhdpi/brand_icon_round.png',
      'android/mipmap-xxxhdpi/brand_icon_foreground.png',
      'ios/iTunesArtwork@1x.png',
      'ios/iTunesArtwork@2x.png',
      'ios/iTunesArtwork@3x.png',
      'ios/AppIcon.appiconset/Contents.json',
      'ios/AppIcon.appiconset/Icon-App-20x20@1x.png',
      'ios/AppIcon.appiconset/Icon-App-60x60@3x.png',
      'ios/AppIcon.appiconset/Icon-App-83.5x83.5@2x.png',
      'ios/AppIcon.appiconset/ItunesArtwork@2x.png',
    ]) {
      expect(entries[name], name).toBeDefined();
    }
    expect(entries['android/mipmap-ldpi/brand_icon_foreground.png']).toBeUndefined();
    expect(pngDimensions(entries['android/mipmap-ldpi/brand_icon.png']!)).toEqual({ width: 36, height: 36 });
    expect(pngDimensions(entries['android/mipmap-mdpi/brand_icon_foreground.png']!)).toEqual({
      width: 108,
      height: 108,
    });
    expect(pngDimensions(entries['android/mipmap-xxxhdpi/brand_icon_foreground.png']!)).toEqual({
      width: 432,
      height: 432,
    });
    expect(pngDimensions(entries['android/playstore-icon.png']!)).toEqual({ width: 512, height: 512 });
    expect(pngDimensions(entries['ios/iTunesArtwork@3x.png']!)).toEqual({ width: 1536, height: 1536 });
    expect(pngDimensions(entries['ios/AppIcon.appiconset/Icon-App-83.5x83.5@2x.png']!)).toEqual({
      width: 167,
      height: 167,
    });

    const adaptiveXml = new TextDecoder().decode(entries['android/mipmap-anydpi-v26/brand_icon.xml']);
    expect(adaptiveXml).toContain('@color/brand_icon_background');
    expect(adaptiveXml).toContain('@mipmap/brand_icon_foreground');
    const backgroundXml = new TextDecoder().decode(entries['android/values/brand_icon_background.xml']);
    expect(backgroundXml).toContain('name="brand_icon_background"');
    expect(backgroundXml).toContain('#336699');
    const contents = JSON.parse(new TextDecoder().decode(entries['ios/AppIcon.appiconset/Contents.json'])) as {
      images: unknown[];
    };
    expect(contents.images).toHaveLength(20);
  });

  test('keeps the full Web favicon package and includes SVG upload support', async ({ page }) => {
    test.setTimeout(120_000);
    await page.click('[data-icon-mode="web"]');
    await expect(page.locator('[data-icon-mode="web"]')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#fv-empty-text')).toContainText('browser-tab');
    await page.setInputFiles('#fv-file', {
      name: 'logo.svg',
      mimeType: 'image/svg+xml',
      buffer: Buffer.from(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#3157d5"/><circle cx="32" cy="32" r="14" fill="#fff"/><script>window.__svgXss=1</script></svg>',
      ),
    });
    await expect(page.locator('#fv-panel')).toBeVisible();
    await expect(page.locator('#fv-meta')).toContainText('logo.svg');
    await expect(page.locator('[data-preview-mode="web"]')).toBeVisible();
    await expect(page.locator('[data-mode-only~="windows"]')).toBeHidden();

    const entries = await downloadZip(page);
    expect(Object.keys(entries)).toHaveLength(8);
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
    expect(pngDimensions(entries['android-chrome-512x512.png']!)).toEqual({ width: 512, height: 512 });
    const injected = await page.evaluate(() => (window as unknown as { __svgXss?: number }).__svgXss);
    expect(injected).toBeUndefined();
  });

  test('generates the Windows desktop and transparent mascot icon package', async ({ page }) => {
    test.setTimeout(120_000);
    await page.click('[data-icon-mode="windows"]');
    await expect(page.locator('[data-icon-mode="windows"]')).toHaveAttribute('aria-selected', 'true');
    await uploadImage(page, '#fv-file', { width: 96, height: 96, mime: 'image/png', transparent: true });
    await expect(page.locator('#fv-panel')).toBeVisible();
    await expect(page.locator('[data-preview-mode="windows"]')).toBeVisible();
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll<HTMLImageElement>('[data-preview-mode="windows"] img')).every(
        (image) => image.complete && image.naturalWidth > 0,
      ),
    );
    await page.fill('#fv-bg', '#8b5cf6');

    const entries = await downloadZip(page);
    expect(Object.keys(entries)).toHaveLength(24);
    for (const name of [
      'windows/icon.ico',
      'windows/mascot.ico',
      'windows/icon-16.png',
      'windows/icon-256.png',
      'windows/icon-512.png',
      'windows/mascot-16.png',
      'windows/mascot-256.png',
      'windows/mascot-512.png',
      'windows/icon.rc',
      'windows/README.txt',
    ]) {
      expect(entries[name], name).toBeDefined();
    }
    const appIco = icoDirectory(entries['windows/icon.ico']!);
    expect(appIco.count).toBe(9);
    expect(appIco.sizes).toEqual([16, 20, 24, 32, 40, 48, 64, 128, 256]);
    expect(icoDirectory(entries['windows/mascot.ico']!).sizes).toContain(256);
    expect(pngDimensions(entries['windows/icon-512.png']!)).toEqual({ width: 512, height: 512 });
    expect(pngDimensions(entries['windows/mascot-256.png']!)).toEqual({ width: 256, height: 256 });

    const appPng = PNG.sync.read(Buffer.from(entries['windows/icon-512.png']!));
    const mascotPng = PNG.sync.read(Buffer.from(entries['windows/mascot-512.png']!));
    // Rounded desktop app icon has transparent corners; mascot is transparent outside the foreground.
    expect(appPng.data[3]).toBe(0);
    expect(appPng.data[(256 * 512 + 256) * 4 + 3]).toBe(255);
    expect(mascotPng.data[3]).toBe(0);
    expect(Array.from(appPng.data.subarray((256 * 512 + 256) * 4, (256 * 512 + 256) * 4 + 3))).toEqual([
      0x8b, 0x5c, 0xf6,
    ]);
    const readme = new TextDecoder().decode(entries['windows/README.txt']!);
    expect(readme).toContain('mascot.ico');
    expect(new TextDecoder().decode(entries['windows/icon.rc']!)).toContain('IDI_ICON1');
  });

  test('rejects a non-image, normalizes names and clears the workspace', async ({ page }) => {
    await page.setInputFiles('#fv-file', {
      name: 'fake.png',
      mimeType: 'image/png',
      buffer: Buffer.from('not an image'),
    });
    await expect(page.locator('#fv-status')).toContainText(/image|decode|unsupported/i);
    await expect(page.locator('#fv-panel')).toBeHidden();

    await page.fill('#fv-android-name', 'My Brand Icon!');
    await page.locator('#fv-android-name').blur();
    await expect(page.locator('#fv-android-name')).toHaveValue('my_brand_icon');

    await uploadImage(page, '#fv-file', { width: 48, height: 48 });
    await expect(page.locator('#fv-panel')).toBeVisible();
    await page.click('#fv-clear');
    await expect(page.locator('#fv-panel')).toBeHidden();
    await expect(page.locator('#fv-meta')).toBeHidden();
    await expect(page.locator('#fv-generate')).toBeDisabled();
  });
});
