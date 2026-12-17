import { expect, test } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';
import { readFileSync } from 'node:fs';
import { gotoRoute } from './helpers';

async function makePdf(pages: number): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  for (let index = 0; index < pages; index += 1) pdf.addPage([300 + index, 400]);
  return Buffer.from(await pdf.save());
}

test.describe('PDF Workspace', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/pdf-workspace');
  });

  test('merges, reorders, rotates and deletes pages from multiple PDFs', async ({ page }) => {
    await page.setInputFiles('#ws-file', [
      { name: 'first.pdf', mimeType: 'application/pdf', buffer: await makePdf(2) },
      { name: 'second.pdf', mimeType: 'application/pdf', buffer: await makePdf(3) },
    ]);
    await expect(page.locator('#ws-meta')).toContainText('5 pages');
    await expect(page.locator('#ws-meta')).toContainText('2 PDFs');
    await expect(page.locator('.pdf-workspace-row')).toHaveCount(5);

    await page.getByRole('button', { name: 'Rotate first.pdf · page 1 90 degrees' }).click();
    await page.getByRole('button', { name: 'Move second.pdf · page 3 up' }).click();
    await page.getByRole('button', { name: 'Delete first.pdf · page 2' }).click();
    await expect(page.locator('.pdf-workspace-row')).toHaveCount(4);
    await page.click('#ws-build');
    await expect(page.locator('#ws-status')).toContainText('Created a 4-page PDF');
    const downloadPromise = page.waitForEvent('download');
    await page.click('#ws-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('workspace-merged.pdf');
    const path = await download.path();
    if (path) {
      const pdf = await PDFDocument.load(readFileSync(path));
      expect(pdf.getPageCount()).toBe(4);
      expect(pdf.getPage(0).getRotation().angle).toBe(90);
      expect(pdf.getPage(1).getWidth()).toBe(300);
      expect(pdf.getPage(2).getWidth()).toBe(302);
    }
  });

  test('builds only selected pages for split export', async ({ page }) => {
    await page.setInputFiles('#ws-file', [
      { name: 'source.pdf', mimeType: 'application/pdf', buffer: await makePdf(3) },
    ]);
    await page.locator('.pdf-workspace-row input[type="checkbox"]').nth(1).uncheck();
    await page.click('#ws-build-selected');
    await expect(page.locator('#ws-status')).toContainText('Created a 2-page PDF from selected pages');
    const downloadPromise = page.waitForEvent('download');
    await page.click('#ws-selected-download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('workspace-selected.pdf');
    const path = await download.path();
    if (path) {
      const pdf = await PDFDocument.load(readFileSync(path));
      expect(pdf.getPageCount()).toBe(2);
    }
  });

  test('rejects non-PDF input and clears the workspace', async ({ page }) => {
    await page.setInputFiles('#ws-file', {
      name: 'fake.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('not a pdf'),
    });
    await expect(page.locator('#ws-status')).toContainText('not a valid PDF');
    await expect(page.locator('#ws-panel')).toBeHidden();

    await page.setInputFiles('#ws-file', [
      { name: 'source.pdf', mimeType: 'application/pdf', buffer: await makePdf(2) },
    ]);
    await expect(page.locator('.pdf-workspace-row')).toHaveCount(2);
    await page.click('#ws-clear');
    await expect(page.locator('.pdf-workspace-row')).toHaveCount(0);
    await expect(page.locator('#ws-panel')).toBeHidden();
  });
});
