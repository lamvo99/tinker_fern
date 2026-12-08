import { expect, test } from '@playwright/test';
import { PUBLISHED_TOOLS } from '../../src/tools/registry';
import { gotoRoute, makeImageBuffer } from './helpers';

const MARKER = 'PRIVACY_MARKER_9f3a7c';

test.describe('Privacy and network isolation', () => {
  for (const tool of PUBLISHED_TOOLS) {
    test(`no input or filename transmission on ${tool.slug}`, async ({ page }) => {
      const requests: Array<{ url: string; method: string; body: string | null }> = [];
      page.on('request', (request) => {
        requests.push({
          url: request.url(),
          method: request.method(),
          body: request.postData() ?? null,
        });
      });

      await gotoRoute(page, `/tools/${tool.slug}`);
      const textInput = page
        .locator('textarea:visible, input[type="text"]:visible, input[type="search"]:visible')
        .first();
      if ((await textInput.count()) && (await textInput.isEnabled())) {
        await textInput.fill(MARKER);
      }

      if (tool.category === 'image') {
        const inputSelector =
          tool.slug === 'image-compressor'
            ? '#ic-file'
            : tool.slug === 'image-resizer'
              ? '#ir-file'
              : tool.slug === 'batch-image-compressor'
                ? '#bc-file'
                : tool.slug === 'exif-remover'
                  ? '#ex-file'
                  : '#iv-file';
        const file = await makeImageBuffer(page, { width: 60, height: 40 });
        await page.setInputFiles(inputSelector, { ...file, name: `${MARKER}.png` });
      }

      const action = page.locator('.workbench button.btn-primary:visible').first();
      if ((await action.count()) > 0 && (await action.isEnabled())) {
        await action.click({ timeout: 2500 }).catch(() => undefined);
      }
      await page.waitForTimeout(40);

      const offender = requests.find(
        (request) =>
          request.url.includes(MARKER) ||
          (request.body ?? '').includes(MARKER) ||
          request.method === 'POST' ||
          request.method === 'PUT',
      );
      expect(offender, JSON.stringify(offender, null, 2)).toBeUndefined();
    });
  }

  test('all requests stay on the site origin', async ({ page }) => {
    const external: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (
        url.hostname !== 'localhost' &&
        url.hostname !== '127.0.0.1' &&
        !url.protocol.startsWith('blob') &&
        !url.protocol.startsWith('data')
      ) {
        external.push(request.url());
      }
    });

    for (const route of [
      '/',
      '/tools',
      '/tools/password-generator',
      '/tools/image-compressor',
      '/guides',
      '/privacy',
    ]) {
      await gotoRoute(page, route);
    }
    expect(external).toEqual([]);
  });

  test('secrets and inputs never reach local storage', async ({ page }) => {
    await gotoRoute(page, '/tools/password-generator');
    const password = await page.locator('#pw-output').inputValue();

    await gotoRoute(page, '/tools/json-formatter');
    await page.fill('#json-input', `{"secret":"${MARKER}"}`);
    await page.click('#json-format');

    await gotoRoute(page, '/tools/base64');
    await page.fill('#b64-input', MARKER);
    await page.click('#b64-run');

    const storage = await page.evaluate(() => JSON.stringify(localStorage));
    expect(storage).not.toContain(MARKER);
    expect(storage).not.toContain(password);
    expect(page.url()).not.toContain(MARKER);
  });

  test('only allowlisted preference keys are stored', async ({ page }) => {
    await gotoRoute(page, '/tools/json-formatter');
    await page.click('[data-favorite]');
    const keys = await page.evaluate(() => Object.keys(localStorage).sort());
    expect(keys.every((key) => key.startsWith('tinkerfern.'))).toBe(true);
  });
});
