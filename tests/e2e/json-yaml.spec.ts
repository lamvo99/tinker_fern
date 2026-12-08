import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('JSON ↔ YAML', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/json-yaml');
  });

  test('converts JSON to YAML and copies it', async ({ page }) => {
    await page.fill('#jy-input', '{"name":"TinkerFern","tools":33,"local":true}');
    await page.click('#jy-convert');
    await expect(page.locator('#jy-output')).toHaveValue(/name: TinkerFern/);
    await expect(page.locator('#jy-output')).toHaveValue(/tools: 33/);
    await page.click('#jy-copy');
    await expect.poll(() => readClipboard(page)).toContain('name: TinkerFern');
  });

  test('converts YAML to typed JSON and swaps', async ({ page }) => {
    await page.click('[data-yaml-mode="yaml-to-json"]');
    await page.fill('#jy-input', 'name: TinkerFern\ntools: 33\nlocal: true\nlist:\n  - one\n  - two\n');
    await page.click('#jy-convert');
    const output = await page.locator('#jy-output').inputValue();
    expect(JSON.parse(output)).toEqual({ name: 'TinkerFern', tools: 33, local: true, list: ['one', 'two'] });
    await page.click('#jy-swap');
    await expect(page.locator('#jy-input')).toHaveValue(/"name": "TinkerFern"/);
    await expect(page.locator('#jy-output-label')).toHaveText('YAML output');
  });

  test('rejects malformed input and clears', async ({ page }) => {
    await page.fill('#jy-input', '{bad');
    await page.click('#jy-convert');
    await expect(page.locator('#jy-error')).toContainText(/JSON|token|position/i);
    await expect(page.locator('#jy-copy')).toBeDisabled();
    await page.click('#jy-clear');
    await expect(page.locator('#jy-input')).toHaveValue('');
    await expect(page.locator('#jy-empty')).toBeVisible();
  });
});
