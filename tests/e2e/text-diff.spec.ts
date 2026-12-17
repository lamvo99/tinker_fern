import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Text Diff Checker', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/text-diff');
  });

  test('shows added and removed lines with text labels', async ({ page }) => {
    await page.fill('#diff-old', 'alpha\nbeta\ngamma');
    await page.fill('#diff-new', 'alpha\nBETA\ngamma\ndelta');
    await page.click('#diff-compare');

    await expect(page.locator('#diff-view')).toBeVisible();
    await expect(page.locator('#diff-view')).toContainText('Added line: delta');
    await expect(page.locator('#diff-view')).toContainText('Removed line: beta');
    await expect(page.locator('#diff-status')).toContainText('2 lines added');
  });

  test('reports identical text', async ({ page }) => {
    await page.fill('#diff-old', 'same');
    await page.fill('#diff-new', 'same');
    await page.click('#diff-compare');
    await expect(page.locator('#diff-status')).toContainText('identical');
  });

  test('survives empty versus non-empty comparison', async ({ page }) => {
    await page.fill('#diff-new', 'new');
    await page.click('#diff-compare');
    await expect(page.locator('#diff-view')).toContainText('new');
  });

  test('copies the diff, swaps and resets', async ({ page }) => {
    await page.fill('#diff-old', 'a');
    await page.fill('#diff-new', 'b');
    await page.click('#diff-compare');
    await page.click('#diff-copy');
    expect(await readClipboard(page)).toContain('-a');

    await page.click('#diff-swap');
    await expect(page.locator('#diff-old')).toHaveValue('b');
    await page.click('#diff-clear');
    await expect(page.locator('#diff-old')).toHaveValue('');
    await expect(page.locator('#diff-view')).toBeHidden();
    await expect(page.locator('#diff-copy')).toBeDisabled();
  });

  test('normalizes CRLF and notes it', async ({ page }) => {
    await page.fill('#diff-old', 'a\r\nb');
    await page.fill('#diff-new', 'a\nb');
    await page.click('#diff-compare');
    await expect(page.locator('#diff-status')).toContainText('normalized to LF');
  });

  test('supports word/character modes, ignoring whitespace and side-by-side view', async ({ page }) => {
    await page.fill('#diff-old', '  hello   world ');
    await page.fill('#diff-new', 'hello brave world');
    await page.check('#diff-ignore-whitespace');
    await page.selectOption('#diff-granularity', 'words');
    await page.click('#diff-compare');
    await expect(page.locator('#diff-status')).toContainText('word change');
    await page.click('#diff-view-split');
    await expect(page.locator('#diff-view')).toHaveClass(/diff-view--split/);
    await expect(page.locator('.diff-split-row')).not.toHaveCount(0);
    await expect(page.locator('#diff-view')).toContainText('brave');
  });
});
