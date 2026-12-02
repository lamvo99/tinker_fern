import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { computeImagePlacement, countPdfPages, mergePdfs } from '../../src/lib/pdf';

async function samplePdf(pages: number): Promise<ArrayBuffer> {
  const pdf = await PDFDocument.create();
  for (let index = 0; index < pages; index += 1) pdf.addPage([300 + index, 400]);
  const bytes = await pdf.save();
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

describe('pdf utilities', () => {
  it('computes A4 contain placement with margins', () => {
    const placement = computeImagePlacement(200, 100, {
      page: 'a4',
      orientation: 'portrait',
      margin: 'small',
      fit: 'contain',
    });
    expect(placement.pageWidth).toBeCloseTo(595.28, 2);
    expect(placement.pageHeight).toBeCloseTo(841.89, 2);
    expect(placement.drawWidth / placement.drawHeight).toBeCloseTo(2, 5);
  });

  it('switches A4 to landscape automatically', () => {
    const placement = computeImagePlacement(3000, 1000, {
      page: 'a4',
      orientation: 'auto',
      margin: 'none',
      fit: 'contain',
    });
    expect(placement.pageWidth).toBeGreaterThan(placement.pageHeight);
  });

  it('uses image size for fit mode', () => {
    const placement = computeImagePlacement(800, 600, {
      page: 'fit',
      orientation: 'portrait',
      margin: 'none',
      fit: 'contain',
    });
    expect(placement.pageWidth).toBe(800);
    expect(placement.pageHeight).toBe(600);
    expect(placement.drawWidth).toBeCloseTo(800, 5);
  });

  it('merges PDFs in order and preserves page count', async () => {
    const first = await samplePdf(2);
    const second = await samplePdf(3);
    const result = await mergePdfs([first, second]);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const buffer = result.data.buffer.slice(
      result.data.byteOffset,
      result.data.byteOffset + result.data.byteLength,
    ) as ArrayBuffer;
    expect(await countPdfPages(buffer)).toBe(5);
  });

  it('rejects corrupt input', async () => {
    const result = await mergePdfs([new Uint8Array([1, 2, 3]).buffer]);
    expect(result.ok).toBe(false);
  });
});
