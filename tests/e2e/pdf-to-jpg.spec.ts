import { expect, test } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';
import { unzipSync } from 'fflate';
import { readFileSync } from 'node:fs';
import { gotoRoute } from './helpers';

async function makePdf(pages: number): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  for (let index = 0; index < pages; index += 1) pdf.addPage([300, 400]);
  return Buffer.from(await pdf.save());
}

test.describe('PDF to JPG', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/pdf-to-jpg');
  });

  test('renders a page range into a ZIP', async ({ page }) => {
    await page.setInputFiles('#pj-file', {
      name: 'source.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf(3),
    });
    await expect(page.locator('#pj-meta')).toContainText('3 pages');
    await page.fill('#pj-range', '1-2');
    await page.click('#pj-run');
    await expect(page.locator('#pj-status')).toContainText('Rendered 2 pages', { timeout: 30000 });
    const downloadPromise = page.waitForEvent('download');
    await page.click('#pj-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('source-pages.zip');
    const path = await download.path();
    if (path) {
      const entries = unzipSync(readFileSync(path));
      const names = Object.keys(entries).sort();
      expect(names).toEqual(['page-001.jpg', 'page-002.jpg']);
      expect(Array.from(entries[names[0]!]!.subarray(0, 3))).toEqual([0xff, 0xd8, 0xff]);
    }
  });

  test('rejects invalid input', async ({ page }) => {
    await page.setInputFiles('#pj-file', {
      name: 'fake.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('not a pdf'),
    });
    await expect(page.locator('#pj-status')).toContainText(/not a readable PDF/i);
    await expect(page.locator('#pj-panel')).toBeHidden();
  });
});
