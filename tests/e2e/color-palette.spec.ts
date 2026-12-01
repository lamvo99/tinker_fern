import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Color Palette Generator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/color-palette');
  });

  test('generates deterministic labeled swatches', async ({ page }) => {
    await page.fill('#cp-seed', '#3157D5');
    await page.click('#cp-generate');
    const first = await page.locator('.swatch-hex').allTextContents();
    expect(first).toHaveLength(5);
    for (const color of first) expect(color).toMatch(/^#[0-9A-F]{6}$/);

    await page.click('#cp-generate');
    expect(await page.locator('.swatch-hex').allTextContents()).toEqual(first);
    await expect(page.locator('.contrast-row')).toHaveCount(10);
  });

  test('changes harmony and count', async ({ page }) => {
    await page.selectOption('#cp-mode', 'triadic');
    await page.selectOption('#cp-count', '8');
    await page.click('#cp-generate');
    await expect(page.locator('.swatch')).toHaveCount(8);
  });

  test('copies a swatch and exports CSS/JSON', async ({ page }) => {
    await page.click('#cp-generate');
    const hex = await page.locator('.swatch-hex').first().textContent();
    await page.locator('.swatch').first().getByRole('button', { name: /Copy/ }).click();
    expect(await readClipboard(page)).toBe(hex);

    const cssPromise = page.waitForEvent('download');
    await page.click('#cp-export-css');
    expect((await cssPromise).suggestedFilename()).toBe('palette.css');

    const jsonPromise = page.waitForEvent('download');
    await page.click('#cp-export-json');
    expect((await jsonPromise).suggestedFilename()).toBe('palette.json');
  });

  test('rejects invalid seed and resets', async ({ page }) => {
    await page.fill('#cp-seed', 'zzz');
    await page.click('#cp-generate');
    await expect(page.locator('#cp-error')).toContainText('HEX');

    await page.fill('#cp-seed', '#0af');
    await page.click('#cp-generate');
    await expect(page.locator('#cp-seed')).toHaveValue('#00AAFF');
    await page.click('#cp-reset');
    await expect(page.locator('.swatch')).toHaveCount(0);
    await expect(page.locator('#cp-export-css')).toBeDisabled();
  });
});
