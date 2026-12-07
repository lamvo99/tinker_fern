import { expect, test } from '@playwright/test';
import { gotoRoute, makeImageBuffer, readClipboard } from './helpers';

test.describe('Image to Base64', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/image-to-base64');
  });

  test('converts an image to a data URL and copies it', async ({ page }) => {
    const file = await makeImageBuffer(page, { width: 80, height: 60, mime: 'image/png' });
    await page.setInputFiles('#ib-file', file);
    await expect(page.locator('#ib-status')).toContainText('Base64 generated');
    await expect(page.locator('#ib-output')).toHaveValue(/^data:image\/png;base64,/);
    await page.click('#ib-copy');
    await expect.poll(() => readClipboard(page)).toContain('data:image/png;base64,');
  });

  test('supports CSS, HTML and raw output', async ({ page }) => {
    const file = await makeImageBuffer(page, { width: 40, height: 40, mime: 'image/png' });
    await page.setInputFiles('#ib-file', file);
    await page.selectOption('#ib-mode', 'css');
    await expect(page.locator('#ib-output')).toHaveValue(/background-image: url\("data:image\/png/);
    await page.selectOption('#ib-mode', 'html');
    await expect(page.locator('#ib-output')).toHaveValue(/<img src="data:image\/png/);
    await page.selectOption('#ib-mode', 'raw');
    await expect(page.locator('#ib-output')).not.toHaveValue(/^data:/);
  });

  test('rejects a non-image and clears', async ({ page }) => {
    await page.setInputFiles('#ib-file', {
      name: 'fake.png',
      mimeType: 'image/png',
      buffer: Buffer.from('not an image'),
    });
    await expect(page.locator('#ib-status')).toContainText('fake.png');
    await expect(page.locator('#ib-preview-panel')).toBeHidden();

    const file = await makeImageBuffer(page, { width: 32, height: 32, mime: 'image/png' });
    await page.setInputFiles('#ib-file', file);
    await page.click('#ib-clear');
    await expect(page.locator('#ib-preview-panel')).toBeHidden();
    await expect(page.locator('#ib-output-field')).toBeHidden();
  });
});
