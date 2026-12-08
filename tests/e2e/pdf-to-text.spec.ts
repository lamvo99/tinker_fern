import { expect, test } from '@playwright/test';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { gotoRoute, readClipboard } from './helpers';

async function makeTextPdf(): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const first = pdf.addPage([400, 300]);
  first.drawText('Hello from page one', { x: 40, y: 240, size: 18, font });
  const second = pdf.addPage([400, 300]);
  second.drawText('Second page text', { x: 40, y: 240, size: 18, font });
  return Buffer.from(await pdf.save());
}

test.describe('PDF to Text', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/pdf-to-text');
  });

  test('extracts selectable text and copies it', async ({ page }) => {
    await page.setInputFiles('#pt-file', {
      name: 'text.pdf',
      mimeType: 'application/pdf',
      buffer: await makeTextPdf(),
    });
    await expect(page.locator('#pt-meta')).toContainText('2 pages');
    await page.click('#pt-run');
    await expect(page.locator('#pt-output')).toHaveValue(/Hello from page one/, { timeout: 30000 });
    await expect(page.locator('#pt-output')).toHaveValue(/Second page text/);
    await page.click('#pt-copy');
    await expect.poll(() => readClipboard(page)).toContain('Hello from page one');
  });

  test('adds page markers and downloads text', async ({ page }) => {
    await page.setInputFiles('#pt-file', {
      name: 'text.pdf',
      mimeType: 'application/pdf',
      buffer: await makeTextPdf(),
    });
    await page.check('#pt-markers');
    await page.click('#pt-run');
    await expect(page.locator('#pt-output')).toHaveValue(/--- Page 1 ---/);
    const downloadPromise = page.waitForEvent('download');
    await page.click('#pt-download');
    expect((await downloadPromise).suggestedFilename()).toBe('extracted-text.txt');
  });
});
