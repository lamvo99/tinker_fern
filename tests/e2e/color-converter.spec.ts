import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Color Converter', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/color-converter');
  });

  test('converts HEX to RGB and HSL and copies', async ({ page }) => {
    await page.fill('#cc-input', '#FF0000');
    await expect(page.locator('#cc-out-rgb')).toHaveText('rgb(255, 0, 0)');
    await expect(page.locator('#cc-out-hsl')).toHaveText('hsl(0, 100%, 50%)');
    await expect(page.locator('#cc-preview-hex')).toHaveText('#FF0000');

    await page.locator('[data-copy-color="rgb"]').click();
    expect(await readClipboard(page)).toBe('rgb(255, 0, 0)');
  });

  test('expands shorthand HEX', async ({ page }) => {
    await page.fill('#cc-input', '#0af');
    await expect(page.locator('#cc-out-hex')).toHaveText('#00AAFF');
  });

  test('converts RGB and HSL input modes', async ({ page }) => {
    await page.click('[data-color-mode="rgb"]');
    await page.fill('#cc-input', '49, 87, 213');
    await expect(page.locator('#cc-out-hex')).toHaveText('#3157D5');

    await page.click('[data-color-mode="hsl"]');
    await page.fill('#cc-input', '226, 66%, 51%');
    await expect(page.locator('#cc-out-hex')).toHaveText('#3056D5');
  });

  test('rejects out-of-range values and alpha syntax', async ({ page }) => {
    await page.click('[data-color-mode="rgb"]');
    await page.fill('#cc-input', '300, 0, 0');
    await expect(page.locator('#cc-error')).toContainText('0 to 255');

    await page.fill('#cc-input', 'rgba(1,2,3,0.5)');
    await expect(page.locator('#cc-error')).toBeVisible();

    await page.click('[data-color-mode="hsl"]');
    await page.fill('#cc-input', '361, 50%, 50%');
    await expect(page.locator('#cc-error')).toContainText('0–360');
  });

  test('resets to an empty state', async ({ page }) => {
    await page.fill('#cc-input', '#123456');
    await page.click('#cc-reset');
    await expect(page.locator('#cc-input')).toHaveValue('');
    await expect(page.locator('#cc-out-hex')).toHaveText('—');
    await expect(page.locator('#cc-preview-hex')).toHaveText('No valid color');
  });
});
