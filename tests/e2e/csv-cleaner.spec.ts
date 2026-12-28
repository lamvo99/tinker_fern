import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { gotoRoute } from './helpers';

test.describe('CSV Cleaner', () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, '/tools/csv-cleaner');
  });

  test('cleans a sample CSV with duplicate rows, whitespace and dates', async ({ page }) => {
    await page.click('#cc-sample');
    await expect(page.locator('#cc-stats')).toContainText('8 rows in → 5 rows out');
    await expect(page.locator('#cc-stats')).toContainText('2 duplicate rows removed');
    await expect(page.locator('#cc-stats')).toContainText('1 empty row removed');
    await expect(page.locator('#cc-stats')).toContainText('4 dates normalized');
    await expect(page.locator('#cc-stats')).toContainText('4 columns');
    const output = (await page.locator('#cc-output').textContent()) ?? '';
    expect(output).toContain('An,an@example.com,2026-12-01,VIP customer');
    expect(output).toContain('Binh,binh@example.com,2026-12-31,');
    expect(output).toContain('Chi,chi@example.com,2026-12-31,New');
    expect(output).toContain('Dung,dung@example.com,01/02/2026,Ambiguous date stays unchanged');
    expect(output.match(/An,an@example\.com/g)?.length).toBe(1);
    expect(output.match(/Chi,chi@example\.com/g)?.length).toBe(1);

    const [download] = await Promise.all([page.waitForEvent('download'), page.click('#cc-download')]);
    expect(download.suggestedFilename()).toBe('cleaned.csv');
    const path = await download.path();
    if (path) {
      const csv = readFileSync(path, 'utf8');
      expect(csv).toContain('name,email,joined,notes');
      expect(csv).toContain('An,an@example.com,2026-12-01,VIP customer');
    }
  });

  test('loads a local CSV file and applies chosen options', async ({ page }) => {
    const csv = 'id;name;note\n1; An ;"hello; world"\n1;An;"hello; world"\n2;;\n';
    await page.setInputFiles('#cc-file', {
      name: 'messy.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from(csv),
    });
    await expect(page.locator('#cc-stats')).toContainText('4 rows in → 3 rows out');
    const output = (await page.locator('#cc-output').textContent()) ?? '';
    expect(output).toContain('1;An;"hello; world"');

    await page.uncheck('#cc-duplicates');
    await page.click('#cc-run');
    const unfiltered = (await page.locator('#cc-output').textContent()) ?? '';
    expect(unfiltered.match(/1;An/g)?.length).toBe(2);
  });

  test('reports empty input clearly and resets', async ({ page }) => {
    await page.click('#cc-run');
    await expect(page.locator('#cc-status')).toContainText('Paste CSV');
    await page.fill('#cc-input', 'name,email\nAn,an@example.com');
    await page.click('#cc-run');
    await expect(page.locator('#cc-status')).toContainText(/Cleaned|No changes|ready/);
    await expect(page.locator('#cc-copy')).toBeEnabled();
    await page.click('#cc-clear');
    await expect(page.locator('#cc-output')).toHaveText('—');
    await expect(page.locator('#cc-download')).toBeDisabled();
  });
});
