import { expect, test } from '@playwright/test';
import { gotoRoute, readClipboard } from './helpers';

test.describe('Password Generator', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/password-generator');
  });

  test('generates a 20-character password with all groups', async ({ page }) => {
    const value = await page.locator('#pw-output').inputValue();
    expect(value).toHaveLength(20);
    expect(/[a-z]/.test(value)).toBe(true);
    expect(/[A-Z]/.test(value)).toBe(true);
    expect(/[0-9]/.test(value)).toBe(true);
    await expect(page.locator('#pw-entropy')).toContainText('bits');
  });

  test('reveals, copies and regenerates', async ({ page }) => {
    await expect(page.locator('#pw-output')).toHaveAttribute('type', 'password');
    await page.click('#pw-reveal');
    await expect(page.locator('#pw-output')).toHaveAttribute('type', 'text');
    const first = await page.locator('#pw-output').inputValue();

    await page.click('#pw-copy');
    expect(await readClipboard(page)).toBe(first);

    await page.click('#pw-generate');
    const second = await page.locator('#pw-output').inputValue();
    expect(second).not.toBe(first);
  });

  test('honours length and character options', async ({ page }) => {
    await page.fill('#pw-length-number', '12');
    await page.locator('#pw-upper').uncheck();
    await page.locator('#pw-lower').uncheck();
    await page.locator('#pw-numbers').uncheck();
    await page.click('#pw-generate');
    const value = await page.locator('#pw-output').inputValue();
    expect(value).toHaveLength(12);
    expect(value).toMatch(/^[^a-zA-Z0-9]+$/);
  });

  test('requires at least one group and discards the secret', async ({ page }) => {
    await page.locator('#pw-lower').uncheck();
    await page.locator('#pw-upper').uncheck();
    await page.locator('#pw-numbers').uncheck();
    await page.locator('#pw-symbols').uncheck();
    await page.click('#pw-generate');
    await expect(page.locator('#pw-error')).toContainText('at least one');

    await page.locator('#pw-lower').check();
    await page.click('#pw-generate');
    await page.click('#pw-reset');
    await expect(page.locator('#pw-output')).toHaveValue('');
    await expect(page.locator('#pw-copy')).toBeDisabled();
  });

  test('never persists the secret in local storage or the URL', async ({ page }) => {
    const value = await page.locator('#pw-output').inputValue();
    const stored = await page.evaluate(() => JSON.stringify(localStorage));
    expect(stored).not.toContain(value);
    expect(page.url()).not.toContain(value);
  });

  test('switches to passphrase mode with word count, separator and digit options', async ({ page }) => {
    await page.click('[data-pw-mode="passphrase"]');
    await expect(page.locator('#pw-passphrase-fields')).toBeVisible();
    await expect(page.locator('#pw-password-fields')).toBeHidden();
    await page.fill('#pw-words-number', '6');
    await page.selectOption('#pw-separator', '_');
    await page.check('#pw-capitalize');
    await page.check('#pw-add-number');
    await page.click('#pw-generate');
    const value = await page.locator('#pw-output').inputValue();
    const parts = value.split('_');
    expect(parts).toHaveLength(7);
    expect(parts[0]).toMatch(/^[A-Z]/);
    expect(parts[5]).toMatch(/^[A-Z]/);
    expect(parts[6]).toMatch(/^\d$/);
    await expect(page.locator('#pw-entropy')).toContainText('bits');
    await page.click('[data-pw-mode="password"]');
    await expect(page.locator('#pw-password-fields')).toBeVisible();
  });
});
