import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Percentage Calculator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/percentage-calculator');
  });

  test('computes X% of Y', async ({ page }) => {
    await page.fill('#pct-first', '15');
    await page.fill('#pct-second', '200');
    await expect(page.locator('#pct-result')).toHaveText('30');
    await expect(page.locator('#pct-formula')).toContainText('15% × 200');
    await page.click('#pct-copy');
    expect(await readClipboard(page)).toBe('30');
  });

  test('computes a share and a percentage change', async ({ page }) => {
    await page.click('[data-pct-mode="share"]');
    await page.fill('#pct-first', '30');
    await page.fill('#pct-second', '200');
    await expect(page.locator('#pct-result')).toHaveText('15%');

    await page.click('[data-pct-mode="change"]');
    await page.fill('#pct-first', '120');
    await page.fill('#pct-second', '100');
    await expect(page.locator('#pct-result')).toHaveText('-16.666667%');
    await expect(page.locator('#pct-formula')).toContainText('decrease');
  });

  test('handles zero denominators explicitly', async ({ page }) => {
    await page.click('[data-pct-mode="share"]');
    await page.fill('#pct-first', '5');
    await page.fill('#pct-second', '0');
    await expect(page.locator('#pct-result')).toHaveText('Undefined');
    await expect(page.locator('#pct-status')).toContainText('Undefined');

    await page.click('[data-pct-mode="change"]');
    await page.fill('#pct-first', '0');
    await page.fill('#pct-second', '5');
    await expect(page.locator('#pct-status')).toContainText('starting value is the denominator');
  });

  test('accepts decimals and negatives and resets', async ({ page }) => {
    await page.fill('#pct-first', '-10.5');
    await page.fill('#pct-second', '20');
    await expect(page.locator('#pct-result')).toHaveText('-2.1');
    await page.click('#pct-reset');
    await expect(page.locator('#pct-first')).toHaveValue('');
    await expect(page.locator('#pct-result')).toHaveText('—');
  });

  test('rejects text input', async ({ page }) => {
    await page.fill('#pct-first', 'abc');
    await page.fill('#pct-second', '10');
    await expect(page.locator('#pct-status')).toContainText('must be a number');
  });
});
