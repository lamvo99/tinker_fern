import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

const cases = [
  {
    route: '/tools/case-converter',
    input: 'Xin chào thế giới',
    op: 'upper',
    expected: 'XIN CHÀO THẾ GIỚI',
    check: '#tp-output',
  },
  {
    route: '/tools/remove-duplicate-lines',
    input: 'b\na\nb\nc',
    op: 'dedupe',
    expected: 'b\na\nc',
    check: '#tp-output',
  },
  {
    route: '/tools/sort-lines',
    input: 'banana\napple\ncherry',
    op: 'sort',
    expected: 'apple\nbanana\ncherry',
    check: '#tp-output',
  },
  {
    route: '/tools/remove-extra-spaces',
    input: 'a   b\t\tc',
    op: 'collapse',
    expected: 'a b c',
    check: '#tp-output',
  },
];

for (const item of cases) {
  test.describe(item.route, () => {
    test('applies its preset operation', async ({ page }) => {
      await gotoRoute(page, item.route);
      await page.fill('#tp-input', item.input);
      await page.click(`[data-tp-op="${item.op}"]`);
      await expect(page.locator(item.check)).toHaveValue(item.expected);
      await page.click('#tp-copy');
      expect(await readClipboard(page)).toBe(item.expected);
    });

    test('resets', async ({ page }) => {
      await gotoRoute(page, item.route);
      await page.fill('#tp-input', item.input);
      await page.click('#tp-clear');
      await expect(page.locator('#tp-input')).toHaveValue('');
      await expect(page.locator('#tp-copy')).toBeDisabled();
    });
  });
}
