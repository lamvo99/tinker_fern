import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('JSON Formatter & Validator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/json-formatter');
  });

  test('formats valid JSON and copies the exact output', async ({ page }) => {
    await page.fill('#json-input', '{"name":"Tiếng Việt","nested":{"ok":true},"n":2}');
    await page.click('#json-format');
    const output = page.locator('#json-output');
    await expect(output).toContainText('"name": "Tiếng Việt"');
    await expect(page.locator('#json-status')).toContainText('Formatted valid JSON');

    await page.click('#json-copy');
    expect(await readClipboard(page)).toBe(await output.textContent());
  });

  test('shows a parse error with a location and keeps input', async ({ page }) => {
    await page.fill('#json-input', '{"a": 1,}');
    await page.click('#json-format');
    await expect(page.locator('#json-error')).toContainText(/Line \d+, column \d+/);
    await expect(page.locator('#json-input')).toHaveValue('{"a": 1,}');
    await expect(page.locator('#json-status')).toHaveClass(/status--error/);
  });

  test('minifies, validates and downloads JSON', async ({ page }) => {
    await page.fill('#json-input', '{ "a" : [ 1, 2 ] }');
    await page.click('#json-minify');
    await expect(page.locator('#json-output')).toHaveText('{"a":[1,2]}');

    await page.click('#json-validate');
    await expect(page.locator('#json-status')).toContainText('Valid JSON');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#json-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('formatted.json');
  });

  test('resets the workbench', async ({ page }) => {
    await page.fill('#json-input', '{"a":1}');
    await page.click('#json-format');
    await page.click('#json-clear');
    await expect(page.locator('#json-input')).toHaveValue('');
    await expect(page.locator('#json-output')).toHaveText('');
    await expect(page.locator('#json-copy')).toBeDisabled();
  });

  test('does not run on empty input and is keyboard operable', async ({ page }) => {
    await page.click('#json-format');
    await expect(page.locator('#json-status')).toContainText('Enter JSON');
    await page.fill('#json-input', '{"a":1}');
    await page.press('#json-input', 'Control+Enter');
    await expect(page.locator('#json-status')).toContainText('Formatted');
  });
});
