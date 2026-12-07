import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('CSV to JSON', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/csv-to-json');
  });

  test('parses headers and quoted cells', async ({ page }) => {
    await page.fill('#jc-input', 'name,note\nAn,"line one\nline two"');
    await page.click('#jc-run');
    await expect(page.locator('#jc-output')).toContainText('"name": "An"');
    await expect(page.locator('#jc-output')).toContainText('line one\\nline two');
    await page.click('#jc-copy');
    await expect.poll(() => readClipboard(page)).toContain('"name": "An"');
  });

  test('infers types when enabled', async ({ page }) => {
    await page.fill('#jc-input', 'a,b,c\n1,true,null');
    await page.check('#jc-infer');
    await page.click('#jc-run');
    await expect(page.locator('#jc-output')).toContainText('"a": 1');
    await expect(page.locator('#jc-output')).toContainText('"b": true');
    await expect(page.locator('#jc-output')).toContainText('"c": null');
  });

  test('supports headerless arrays and empty input', async ({ page }) => {
    await page.fill('#jc-input', '1,2\n3,4');
    await page.uncheck('#jc-header');
    await page.click('#jc-run');
    await expect(page.locator('#jc-output')).toContainText('"1"');
    await page.click('#jc-clear');
    await expect(page.locator('#jc-input')).toHaveValue('');
    await expect(page.locator('#jc-copy')).toBeDisabled();
  });
});
