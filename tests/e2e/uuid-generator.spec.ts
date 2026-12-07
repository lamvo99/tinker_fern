import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

test.describe('UUID Generator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/uuid-generator');
  });

  test('generates the requested number of valid v4 UUIDs', async ({ page }) => {
    await page.fill('#uuid-count', '3');
    await page.click('#uuid-generate');
    const values = await page.locator('.uuid-value').allTextContents();
    expect(values).toHaveLength(3);
    for (const value of values) expect(value).toMatch(UUID_V4);
    expect(new Set(values).size).toBe(3);
  });

  test('generates time-ordered v7 UUIDs', async ({ page }) => {
    await page.selectOption('#uuid-version', '7');
    await expect(page.locator('#uuid-list-label')).toHaveText('Version 7 UUIDs');
    await page.fill('#uuid-count', '3');
    await page.click('#uuid-generate');
    const values = await page.locator('.uuid-value').allTextContents();
    expect(values).toHaveLength(3);
    for (const value of values) expect(value[14]).toBe('7');
  });

  test('copies one and all values', async ({ page }) => {
    await page.fill('#uuid-count', '2');
    await page.click('#uuid-generate');
    const values = await page.locator('.uuid-value').allTextContents();
    await page
      .locator('.uuid-row')
      .first()
      .getByRole('button', { name: /Copy UUID 1/ })
      .click();
    expect(await readClipboard(page)).toBe(values[0]);

    await page.click('#uuid-copy-all');
    expect(await readClipboard(page)).toBe(values.join('\n'));
  });

  test('validates count bounds and clears values', async ({ page }) => {
    await page.fill('#uuid-count', '101');
    await page.click('#uuid-generate');
    await expect(page.locator('#uuid-error')).toContainText('maximum is 100');

    await page.fill('#uuid-count', '1');
    await page.click('#uuid-generate');
    await page.click('#uuid-clear');
    await expect(page.locator('.uuid-value')).toHaveCount(0);
    await expect(page.locator('#uuid-copy-all')).toBeDisabled();
  });

  test('downloads a text list and stores nothing', async ({ page }) => {
    await page.fill('#uuid-count', '2');
    await page.click('#uuid-generate');
    const downloadPromise = page.waitForEvent('download');
    await page.click('#uuid-download');
    expect((await downloadPromise).suggestedFilename()).toBe('uuid-list.txt');
    const stored = await page.evaluate(() => JSON.stringify(localStorage));
    const values = await page.locator('.uuid-value').allTextContents();
    for (const value of values) expect(stored).not.toContain(value);
  });
});
