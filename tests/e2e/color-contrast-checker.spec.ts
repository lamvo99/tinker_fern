import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test.describe('Color Contrast Checker', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/color-contrast-checker');
  });

  test('reports a passing ratio and thresholds', async ({ page }) => {
    await expect(page.locator('#cc-ratio')).toHaveText('14.68:1');
    await expect(page.locator('#cc-normal-aa')).toHaveText('Pass');
    await expect(page.locator('#cc-normal-aaa')).toHaveText('Pass');
    await expect(page.locator('#cc-status')).toContainText('Passes WCAG AA');
  });

  test('updates live and flags a failing pair', async ({ page }) => {
    await page.fill('#cc-foreground', '#999999');
    await page.fill('#cc-background', '#FFFFFF');
    await expect(page.locator('#cc-normal-aa')).toHaveText('Fail');
    await expect(page.locator('#cc-status')).toContainText('Fails WCAG AA');
    await expect(page.locator('#cc-preview-normal')).toHaveCSS('color', 'rgb(153, 153, 153)');
  });

  test('suggests the best text colour and swaps', async ({ page }) => {
    await page.fill('#cc-background', '#FFFFFF');
    await page.click('#cc-best');
    await expect(page.locator('#cc-foreground')).toHaveValue('#000000');
    await page.click('#cc-swap');
    await expect(page.locator('#cc-foreground')).toHaveValue('#FFFFFF');
    await expect(page.locator('#cc-background')).toHaveValue('#000000');
  });

  test('loads colours from the query string and resets invalid input', async ({ page }) => {
    await gotoRoute(page, '/tools/color-contrast-checker?fg=%23777777&bg=%23ffffff');
    await expect(page.locator('#cc-foreground')).toHaveValue('#777777');
    await page.fill('#cc-foreground', '#12');
    await expect(page.locator('#cc-foreground-error')).toContainText('Use #RGB');
    await page.click('#cc-reset');
    await expect(page.locator('#cc-foreground')).toHaveValue('#1F2937');
  });
});
