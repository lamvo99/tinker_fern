import { expect, test } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';
import { readFileSync } from 'node:fs';
import { gotoRoute } from './helpers';

async function makePdf(pages: number): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  for (let index = 0; index < pages; index += 1) pdf.addPage([300, 400]);
  return Buffer.from(await pdf.save());
}

test.describe('Merge PDF', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/merge-pdf');
  });

  test('merges two PDFs in order and downloads the result', async ({ page }) => {
    await page.setInputFiles('#mp-file', [
      { name: 'first.pdf', mimeType: 'application/pdf', buffer: await makePdf(2) },
      { name: 'second.pdf', mimeType: 'application/pdf', buffer: await makePdf(3) },
    ]);
    await expect(page.locator('#mp-total')).toContainText('2 files');
    await expect(page.locator('#mp-list')).toContainText('first.pdf');
    await expect(page.locator('#mp-list')).toContainText('second.pdf');

    await page.click('#mp-merge');
    await expect(page.locator('#mp-status')).toContainText('Merged 2 PDFs');

    const downloadPromise = page.waitForEvent('download');
    await page.click('#mp-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('merged.pdf');
    const path = await download.path();
    if (path) {
      const bytes = readFileSync(path);
      expect(bytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
      const merged = await PDFDocument.load(bytes);
      expect(merged.getPageCount()).toBe(5);
    }

    await page.getByRole('button', { name: 'Move second.pdf up' }).click();
    await expect(page.locator('#mp-download')).toBeDisabled();
  });

  test('reorders files before merging', async ({ page }) => {
    await page.setInputFiles('#mp-file', [
      { name: 'a.pdf', mimeType: 'application/pdf', buffer: await makePdf(1) },
      { name: 'b.pdf', mimeType: 'application/pdf', buffer: await makePdf(1) },
    ]);
    await page.getByRole('button', { name: 'Move b.pdf up' }).click();
    await expect(page.locator('#mp-list li').first()).toContainText('b.pdf');
    await expect(page.locator('#mp-list li').last()).toContainText('a.pdf');
  });

  test('rejects non-PDF input and requires two files', async ({ page }) => {
    await page.setInputFiles('#mp-file', {
      name: 'fake.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('not a pdf'),
    });
    await expect(page.locator('#mp-status')).toContainText('not a valid PDF');
    await expect(page.locator('#mp-merge')).toBeDisabled();

    await page.setInputFiles('#mp-file', { name: 'one.pdf', mimeType: 'application/pdf', buffer: await makePdf(1) });
    await expect(page.locator('#mp-total')).toContainText('1 file');
    await expect(page.locator('#mp-merge')).toBeDisabled();
  });
});
