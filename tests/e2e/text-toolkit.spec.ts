import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Text Toolkit', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/text-toolkit');
  });

  test('updates counts and transforms text', async ({ page }) => {
    await page.fill('#text-input', 'xin chào\nxin chào\n\nbonjour');
    await expect(page.locator('#count-words')).toHaveText('5');
    await expect(page.locator('#count-lines')).toHaveText('4');

    await page.click('[data-text-op="upper"]');
    await expect(page.locator('#text-output')).toHaveValue('XIN CHÀO\nXIN CHÀO\n\nBONJOUR');

    await page.click('[data-text-op="dedupe"]');
    await expect(page.locator('#text-output')).toHaveValue('xin chào\n\nbonjour');
  });

  test('copies and downloads results', async ({ page }) => {
    await page.fill('#text-input', 'sort me');
    await page.click('[data-text-op="upper"]');
    await page.click('#text-copy');
    expect(await readClipboard(page)).toBe('SORT ME');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#text-download');
    expect((await downloadPromise).suggestedFilename()).toBe('text-result.txt');
  });

  test('handles empty input and reset', async ({ page }) => {
    await page.click('[data-text-op="sort"]');
    await expect(page.locator('#text-status')).toContainText('Enter some text');
    await page.fill('#text-input', 'a\nb');
    await page.click('[data-text-op="reverse"]');
    await expect(page.locator('#text-output')).toHaveValue('b\na');
    await page.click('#text-clear');
    await expect(page.locator('#text-input')).toHaveValue('');
    await expect(page.locator('#count-words')).toHaveText('0');
    await expect(page.locator('#text-output')).toHaveValue('');
  });

  test('moves the result back into the input', async ({ page }) => {
    await page.fill('#text-input', 'abc');
    await page.click('[data-text-op="upper"]');
    await page.click('#text-use-result');
    await expect(page.locator('#text-input')).toHaveValue('ABC');
    await expect(page.locator('#text-output')).toHaveValue('');
  });

  test('runs the multi-step pipeline with step toggles and preview', async ({ page }) => {
    await page.fill('#text-input', '  beta   x \n\n beta   x\nAlpha   y  ');
    await page.selectOption('#pipe-case', 'upper');
    await page.click('#text-pipeline-run');
    await expect(page.locator('#text-output')).toHaveValue('ALPHA Y\nBETA X');
    await expect(page.locator('#text-status')).toContainText('Pipeline applied: Clean whitespace');

    await page.selectOption('#pipe-case', 'none');
    await expect(page.locator('#text-output')).toHaveValue('Alpha y\nbeta x');
    await page.selectOption('#pipe-sort', 'none');
    await page.uncheck('#pipe-dedupe');
    await page.uncheck('#pipe-clean');
    await page.click('#text-pipeline-run');
    await expect(page.locator('#text-status')).toContainText('Enable at least one pipeline step');
    await expect(page.locator('#text-output')).toHaveValue('beta x\nbeta x\nAlpha y');
    await page.selectOption('#pipe-case', 'upper');
    await expect(page.locator('#text-output')).toHaveValue('  BETA   X \n\n BETA   X\nALPHA   Y  ');
  });
});
