import { expect, test } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';
import { readFileSync } from 'node:fs';
import { gotoRoute } from './helpers';

async function makePdf(pages: number): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  for (let index = 0; index < pages; index += 1) pdf.addPage([300 + index, 400]);
  return Buffer.from(await pdf.save());
}

test.describe('Organize PDF', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/organize-pdf');
  });

  test('rotates, reorders and deletes pages', async ({ page }) => {
    await page.setInputFiles('#op-file', {
      name: 'source.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf(3),
    });
    await expect(page.locator('#op-meta')).toContainText('3 of 3 pages');
    await page.getByRole('button', { name: 'Rotate page 1 90 degrees' }).click();
    await page.getByRole('button', { name: 'Move page 3 up' }).click();
    await page.getByRole('button', { name: 'Delete page 2' }).click();
    await expect(page.locator('.pdf-page-row')).toHaveCount(2);
    await page.click('#op-create');
    await expect(page.locator('#op-status')).toContainText('Created a 2-page PDF');
    const downloadPromise = page.waitForEvent('download');
    await page.click('#op-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('source-organized.pdf');
    const path = await download.path();
    if (path) {
      const pdf = await PDFDocument.load(readFileSync(path));
      expect(pdf.getPageCount()).toBe(2);
      expect(pdf.getPage(0).getRotation().angle).toBe(90);
      expect(pdf.getPage(0).getWidth()).toBe(300);
      expect(pdf.getPage(1).getWidth()).toBe(302);
    }
  });

  test('rotate all can be reset', async ({ page }) => {
    await page.setInputFiles('#op-file', {
      name: 'source.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf(2),
    });
    await page.click('#op-rotate-all');
    await expect(page.locator('.pdf-page-row').first()).toContainText('90°');
    await page.click('#op-reset');
    await expect(page.locator('.pdf-page-row').first()).toContainText('0°');
  });

  test('rejects non-PDF input and clears', async ({ page }) => {
    await page.setInputFiles('#op-file', {
      name: 'fake.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('not a pdf'),
    });
    await expect(page.locator('#op-status')).toContainText('not a valid PDF');
    await expect(page.locator('#op-panel')).toBeHidden();
  });
});
