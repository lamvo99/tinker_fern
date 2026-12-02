import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Hash Generator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/hash-generator');
  });

  test('generates SHA-256 and copies it', async ({ page }) => {
    await page.fill('#hash-input', 'abc');
    await page.click('#hash-run');
    await expect(page.locator('#hash-output')).toHaveText(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    );
    await page.click('#hash-copy');
    expect(await readClipboard(page)).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  test('generates MD5 and compares a digest', async ({ page }) => {
    await page.selectOption('#hash-algorithm', 'MD5');
    await page.click('#hash-run');
    await expect(page.locator('#hash-output')).toHaveText('d41d8cd98f00b204e9800998ecf8427e');
    await page.fill('#hash-compare', 'd41d8cd98f00b204e9800998ecf8427e');
    await expect(page.locator('#hash-compare-result')).toHaveText('Match');
  });

  test('supports HMAC and disables MD5 for HMAC', async ({ page }) => {
    await page.check('#hash-hmac');
    await expect(page.locator('#hash-algorithm option[value="MD5"]')).toBeDisabled();
    await page.fill('#hash-key', 'key');
    await page.fill('#hash-input', 'message');
    await page.click('#hash-run');
    await expect(page.locator('#hash-output')).toHaveText(/^[0-9a-f]{64}$/);
  });

  test('clears the result', async ({ page }) => {
    await page.fill('#hash-input', 'abc');
    await page.click('#hash-run');
    await page.click('#hash-clear');
    await expect(page.locator('#hash-input')).toHaveValue('');
    await expect(page.locator('#hash-output')).toHaveText('—');
    await expect(page.locator('#hash-copy')).toBeDisabled();
  });
});
