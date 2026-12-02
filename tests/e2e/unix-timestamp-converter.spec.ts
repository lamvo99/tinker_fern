import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test.describe('Unix Timestamp Converter', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/unix-timestamp-converter');
  });

  test('converts the documented epoch value', async ({ page }) => {
    await page.fill('#ts-input', '1700000000');
    await page.click('#ts-convert');
    await expect(page.locator('#ts-iso')).toHaveText('2023-11-14T22:13:20.000Z');
    await expect(page.locator('#ts-epoch-seconds')).toHaveText('1700000000');
    await page.selectOption('#ts-zone', 'Asia/Ho_Chi_Minh');
    await expect(page.locator('#ts-zoned')).toContainText('2023-11-15 05:13:20');
  });

  test('auto-detects milliseconds', async ({ page }) => {
    await page.fill('#ts-input', '1700000000000');
    await page.click('#ts-convert');
    await expect(page.locator('#ts-iso')).toHaveText('2023-11-14T22:13:20.000Z');
  });

  test('converts a zoned wall-clock time back to epoch', async ({ page }) => {
    await page.fill('#ts-reverse-input', '2023-11-15T05:13:20');
    await page.selectOption('#ts-reverse-zone', 'Asia/Ho_Chi_Minh');
    await page.click('#ts-reverse-run');
    await expect(page.locator('#ts-reverse-result')).toContainText('1700000000 s');
  });

  test('rejects invalid input and clears', async ({ page }) => {
    await page.fill('#ts-input', 'abc');
    await page.click('#ts-convert');
    await expect(page.locator('#ts-status')).toContainText('digits only');
    await page.fill('#ts-input', '1700000000');
    await page.click('#ts-convert');
    await page.click('#ts-clear');
    await expect(page.locator('#ts-input')).toHaveValue('');
    await expect(page.locator('#ts-copy-details')).toBeDisabled();
  });
});
