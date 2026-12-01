import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Unit Converter', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/unit-converter');
  });

  test('converts length and copies the result', async ({ page }) => {
    await page.fill('#uc-value', '1');
    await page.selectOption('#uc-from', 'km');
    await page.selectOption('#uc-to', 'm');
    await expect(page.locator('#uc-result')).toHaveText('1000');
    await expect(page.locator('#uc-result-unit')).toHaveText('m');
    await page.click('#uc-copy');
    expect(await readClipboard(page)).toBe('1000 m');
  });

  test('converts temperature affinely', async ({ page }) => {
    await page.selectOption('#uc-category', 'temperature');
    await page.fill('#uc-value', '100');
    await page.selectOption('#uc-from', 'c');
    await page.selectOption('#uc-to', 'f');
    await expect(page.locator('#uc-result')).toHaveText('212');
  });

  test('rejects below absolute zero', async ({ page }) => {
    await page.selectOption('#uc-category', 'temperature');
    await page.fill('#uc-value', '-500');
    await page.selectOption('#uc-from', 'c');
    await expect(page.locator('#uc-status')).toContainText('absolute zero');
  });

  test('distinguishes decimal and binary data units', async ({ page }) => {
    await page.selectOption('#uc-category', 'data');
    await page.fill('#uc-value', '1');
    await page.selectOption('#uc-from', 'mb');
    await page.selectOption('#uc-to', 'kb');
    await expect(page.locator('#uc-result')).toHaveText('1000');

    await page.selectOption('#uc-from', 'mib');
    await page.selectOption('#uc-to', 'kib');
    await expect(page.locator('#uc-result')).toHaveText('1024');
  });

  test('swaps units and resets', async ({ page }) => {
    await page.fill('#uc-value', '1');
    await page.selectOption('#uc-from', 'km');
    await page.selectOption('#uc-to', 'm');
    await page.click('#uc-swap');
    await expect(page.locator('#uc-from')).toHaveValue('m');
    await expect(page.locator('#uc-to')).toHaveValue('km');
    await expect(page.locator('#uc-result')).toHaveText('0.001');

    await page.click('#uc-reset');
    await expect(page.locator('#uc-value')).toHaveValue('');
    await expect(page.locator('#uc-result')).toHaveText('—');
  });

  test('rejects invalid numeric input', async ({ page }) => {
    await page.fill('#uc-value', '1,5');
    await expect(page.locator('#uc-status')).toContainText('decimal dot');
  });
});
