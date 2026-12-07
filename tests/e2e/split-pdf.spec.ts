import { expect, test } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';
import { readFileSync } from 'node:fs';
import { gotoRoute } from './helpers';

async function makePdf(pages: number): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  for (let index = 0; index < pages; index += 1) pdf.addPage([300 + index, 400]);
  return Buffer.from(await pdf.save());
}

test.describe('Split PDF', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/split-pdf');
  });

  test('extracts pages in the entered order and downloads a PDF', async ({ page }) => {
    await page.setInputFiles('#sp-file', {
      name: 'source.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf(4),
    });
    await expect(page.locator('#sp-meta')).toContainText('4 pages');
    await page.fill('#sp-range', '4,1-2');
    await page.click('#sp-run');
    await expect(page.locator('#sp-status')).toContainText('Extracted 3 pages');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#sp-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('source-pages.pdf');
    const path = await download.path();
    if (path) {
      const merged = await PDFDocument.load(readFileSync(path));
      expect(merged.getPageCount()).toBe(3);
    }
  });

  test('select all and invalid ranges', async ({ page }) => {
    await page.setInputFiles('#sp-file', {
      name: 'source.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf(5),
    });
    await page.click('#sp-all');
    await expect(page.locator('#sp-range')).toHaveValue('1-5');
    await page.fill('#sp-range', '1-9');
    await expect(page.locator('#sp-error')).toContainText('out of range');
    await expect(page.locator('#sp-run')).toBeDisabled();
  });

  test('rejects non-PDF input and resets', async ({ page }) => {
    await page.setInputFiles('#sp-file', {
      name: 'fake.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('not a pdf'),
    });
    await expect(page.locator('#sp-status')).toContainText('not a valid PDF');
    await expect(page.locator('#sp-panel')).toBeHidden();

    await page.setInputFiles('#sp-file', {
      name: 'source.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf(2),
    });
    await page.click('#sp-clear');
    await expect(page.locator('#sp-panel')).toBeHidden();
  });
});
