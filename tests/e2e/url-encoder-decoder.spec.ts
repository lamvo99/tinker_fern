import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('URL Encoder & Decoder', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/url-encoder-decoder');
  });

  test('encodes and decodes the documented vector', async ({ page }) => {
    await page.fill('#url-input', 'a b&c=d/é');
    await page.click('#url-run');
    await expect(page.locator('#url-output')).toHaveValue('a%20b%26c%3Dd%2F%C3%A9');
    await page.click('[data-url-direction="decode"]');
    await page.fill('#url-input', 'a%20b%26c%3Dd%2F%C3%A9');
    await page.click('#url-run');
    await expect(page.locator('#url-output')).toHaveValue('a b&c=d/é');
  });

  test('form mode and swap work', async ({ page }) => {
    await page.selectOption('#url-mode', 'form');
    await page.fill('#url-input', 'a b');
    await page.click('#url-run');
    await expect(page.locator('#url-output')).toHaveValue('a+b');
    await page.click('#url-swap');
    await expect(page.locator('#url-input')).toHaveValue('a+b');
    await expect(page.locator('[data-url-direction="decode"]')).toHaveAttribute('aria-pressed', 'true');
  });

  test('rejects malformed percent sequences', async ({ page }) => {
    await page.click('[data-url-direction="decode"]');
    await page.fill('#url-input', '%E0%A4%A');
    await page.click('#url-run');
    await expect(page.locator('#url-status')).toContainText('Malformed');
    await expect(page.locator('#url-output')).toHaveValue('');
  });

  test('parses duplicate query parameters and copies output', async ({ page }) => {
    await page.fill('#url-analyze', 'https://example.com/search?x=1&x=2');
    await page.click('#url-analyze-run');
    await expect(page.locator('#url-analysis')).toContainText('?x');
    await page.fill('#url-input', 'hello world');
    await page.click('#url-run');
    await page.click('#url-copy');
    await expect.poll(() => readClipboard(page)).toBe('hello%20world');
  });

  test('clears the workbench', async ({ page }) => {
    await page.fill('#url-input', 'abc');
    await page.click('#url-run');
    await page.click('#url-clear');
    await expect(page.locator('#url-input')).toHaveValue('');
    await expect(page.locator('#url-output')).toHaveValue('');
    await expect(page.locator('#url-copy')).toBeDisabled();
  });
});
