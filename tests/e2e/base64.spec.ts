import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Base64 Encoder / Decoder', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/base64');
    // Wait for the tool module to mount before interacting.
    await expect(page.locator('#b64-status')).toContainText('Encoding uses UTF-8');
  });

  test('encodes UTF-8 text and copies it', async ({ page }) => {
    await page.fill('#b64-input', 'Xin chào 👋');
    await page.click('#b64-run');
    await expect(page.locator('#b64-output')).toHaveValue('WGluIGNow6BvIPCfkYs=');
    await page.click('#b64-copy');
    await expect.poll(() => readClipboard(page)).toBe('WGluIGNow6BvIPCfkYs=');
  });

  test('decodes back and swaps the panels', async ({ page }) => {
    await page.click('[data-b64-mode="decode"]');
    await page.fill('#b64-input', 'SGVsbG8=');
    await page.click('#b64-run');
    await expect(page.locator('#b64-output')).toHaveValue('Hello');

    await page.fill('#b64-input', 'SGVsbG8=');
    await page.click('#b64-run');
    await page.click('#b64-swap');
    await expect(page.locator('[data-b64-mode="encode"]')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#b64-input')).toHaveValue('Hello');
  });

  test('rejects invalid Base64 and invalid UTF-8', async ({ page }) => {
    await page.click('[data-b64-mode="decode"]');
    await page.fill('#b64-input', 'not base64!');
    await page.click('#b64-run');
    await expect(page.locator('#b64-error')).toContainText('Invalid Base64');
    await expect(page.locator('#b64-input')).toHaveAttribute('aria-invalid', 'true');

    await page.fill('#b64-input', '/w==');
    await page.click('#b64-run');
    await expect(page.locator('#b64-error')).toContainText('UTF-8');
  });

  test('downloads and resets', async ({ page }) => {
    await page.fill('#b64-input', 'download me');
    await page.click('#b64-run');
    const downloadPromise = page.waitForEvent('download');
    await page.click('#b64-download');
    expect((await downloadPromise).suggestedFilename()).toBe('base64-encoded.txt');

    await page.click('#b64-clear');
    await expect(page.locator('#b64-input')).toHaveValue('');
    await expect(page.locator('#b64-output')).toHaveValue('');
    await expect(page.locator('#b64-download')).toBeDisabled();
  });
});
