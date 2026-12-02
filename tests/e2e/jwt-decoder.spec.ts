import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

const TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

test.describe('JWT Decoder', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/jwt-decoder');
  });

  test('decodes the jwt.io sample', async ({ page }) => {
    await page.fill('#jwt-input', TOKEN);
    await page.click('#jwt-decode');
    await expect(page.locator('#jwt-header')).toContainText('HS256');
    await expect(page.locator('#jwt-payload')).toContainText('John Doe');
    await expect(page.locator('#jwt-claims')).toContainText('1234567890');
  });

  test('verifies the HMAC signature and rejects a wrong secret', async ({ page }) => {
    await page.fill('#jwt-input', TOKEN);
    await page.click('#jwt-decode');
    await page.fill('#jwt-secret', 'your-256-bit-secret');
    await page.click('#jwt-verify');
    await expect(page.locator('#jwt-verify-result')).toContainText('valid');

    await page.fill('#jwt-secret', 'wrong');
    await page.click('#jwt-verify');
    await expect(page.locator('#jwt-verify-result')).toContainText('does not match');
  });

  test('rejects malformed tokens and clears', async ({ page }) => {
    await page.fill('#jwt-input', 'two.parts');
    await page.click('#jwt-decode');
    await expect(page.locator('#jwt-status')).toContainText('three');
    await page.click('#jwt-clear');
    await expect(page.locator('#jwt-input')).toHaveValue('');
    await expect(page.locator('#jwt-header')).toHaveText('—');
  });
});
