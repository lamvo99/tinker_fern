import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Word Counter', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/word-counter');
  });

  test('counts words and characters live', async ({ page }) => {
    await page.fill('#wc-input', 'Hello world');
    await expect(page.locator('#wc-words')).toHaveText('2');
    await expect(page.locator('#wc-characters')).toHaveText('11');
    await expect(page.locator('#wc-characters-no-spaces')).toHaveText('10');
    await expect(page.locator('#wc-results')).toBeVisible();
  });

  test('shows limit overage', async ({ page }) => {
    await page.fill('#wc-input', 'a'.repeat(200));
    const sms = page.locator('.limit-row').filter({ hasText: 'SMS message' });
    await expect(sms).toHaveAttribute('data-over', 'true');
    await expect(sms).toContainText('40 over');
  });

  test('applies a custom limit', async ({ page }) => {
    await page.fill('#wc-input', 'a'.repeat(30));
    await page.fill('#wc-custom-limit', '20');
    await expect(page.locator('.limit-row').filter({ hasText: 'Custom limit' })).toContainText('10 over');
  });

  test('copies a summary and resets', async ({ page }) => {
    await page.fill('#wc-input', 'Hello world');
    await page.click('#wc-copy');
    expect(await readClipboard(page)).toContain('2 words');
    await page.click('#wc-clear');
    await expect(page.locator('#wc-input')).toHaveValue('');
    await expect(page.locator('#wc-empty')).toBeVisible();
    await expect(page.locator('#wc-copy')).toBeDisabled();
  });

  test('loads a sample and counts top keywords', async ({ page }) => {
    await page.click('#wc-sample');
    await expect(page.locator('#wc-words')).not.toHaveText('0');
    await expect(page.locator('#wc-top-words')).toContainText('brown');
  });

  test('handles empty input without errors', async ({ page }) => {
    await expect(page.locator('#wc-words')).toHaveText('0');
    await expect(page.locator('#wc-status')).toContainText('Paste or type text');
  });
});
