import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Date Calculator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/date-calculator');
  });

  test('calculates a difference with inclusive and signed detail', async ({ page }) => {
    await page.fill('#date-start', '2026-01-01');
    await page.fill('#date-end', '2026-01-31');
    await expect(page.locator('#date-diff-result')).toHaveText('30 days');
    await expect(page.locator('#date-diff-detail')).toContainText('Inclusive count');
    await expect(page.locator('#date-diff-detail')).toContainText('Signed: 30 days');
    await page.click('#date-diff-copy');
    expect(await readClipboard(page)).toContain('30 days');
  });

  test('reverses direction for earlier end dates', async ({ page }) => {
    await page.fill('#date-start', '2026-12-10');
    await page.fill('#date-end', '2026-12-01');
    await expect(page.locator('#date-diff-result')).toHaveText('9 days');
    await expect(page.locator('#date-diff-detail')).toContainText('before');
  });

  test('adds months with month-end clamping', async ({ page }) => {
    await page.click('[data-date-tab="add"]');
    await page.fill('#date-base', '2026-01-31');
    await page.fill('#date-amount', '1');
    await page.selectOption('#date-unit', 'months');
    await expect(page.locator('#date-add-result')).toHaveText('2026-02-28');
    await expect(page.locator('#date-add-detail')).toContainText('Month-end clamp');
  });

  test('subtracts days', async ({ page }) => {
    await page.click('[data-date-tab="add"]');
    await page.fill('#date-base', '2026-12-01');
    await page.fill('#date-amount', '1');
    await page.selectOption('#date-direction', 'subtract');
    await expect(page.locator('#date-add-result')).toHaveText('2026-11-30');
  });

  test('handles empty state and reset', async ({ page }) => {
    await expect(page.locator('#date-diff-result')).toHaveText('—');
    await page.click('[data-date-tab="add"]');
    await expect(page.locator('#date-add-result')).toHaveText('—');
    await page.fill('#date-amount', '5');
    await expect(page.locator('#date-add-result')).not.toHaveText('—');
    await page.click('#date-panel-add [data-date-reset]');
    await expect(page.locator('#date-amount')).toHaveValue('');
    await expect(page.locator('#date-add-result')).toHaveText('—');
  });
});
