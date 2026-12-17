import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('JSON to CSV', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/json-to-csv');
  });

  test('converts objects with a union header', async ({ page }) => {
    await page.fill('#jc-input', '[{"a":1,"b":"x,y"},{"a":2,"c":true}]');
    await page.click('#jc-run');
    await expect(page.locator('#jc-output')).toHaveText('a,b,c\n1,"x,y",\n2,,true');
    await expect(page.locator('#jc-stats')).toContainText('2 rows');
    await page.click('#jc-copy');
    expect(await readClipboard(page)).toContain('a,b,c');
  });

  test('supports delimiter and BOM options', async ({ page }) => {
    await page.fill('#jc-input', '[{"a":1,"b":2}]');
    await page.selectOption('#jc-delimiter', ';');
    await page.check('#jc-bom');
    await page.click('#jc-run');
    const text = await page.locator('#jc-output').textContent();
    expect(text?.startsWith('\uFEFF')).toBe(true);
    expect(text).toContain('a;b');
  });

  test('rejects invalid JSON', async ({ page }) => {
    await page.fill('#jc-input', '{bad');
    await page.click('#jc-run');
    await expect(page.locator('#jc-status')).toContainText('Invalid JSON');
  });

  test('supports direction tabs and one-click swap', async ({ page }) => {
    await page.fill('#jc-input', '[{"name":"An","role":"designer"}]');
    await page.click('#jc-run');
    await expect(page.locator('#jc-output')).toHaveText('name,role\nAn,designer');
    await page.click('#jc-swap');
    await page.click('[data-jc-mode="csv-to-json"]');
    await expect(page.locator('#jc-input-label')).toHaveText('CSV input');
    await page.fill('#jc-input', 'name,role\nAn,designer');
    await page.click('#jc-run');
    await expect(page.locator('#jc-csv-options')).toBeVisible();
    await expect(page.locator('#jc-output')).toContainText('"name": "An"');
  });
});
