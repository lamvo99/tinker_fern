import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import {
  assembleWorkspacePdf,
  computeImagePlacement,
  countPdfPages,
  extractPdfPages,
  mergePdfs,
  organizePdf,
  parsePageRanges,
} from '../../src/lib/pdf';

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

  it('parses page ranges in the entered order without duplicates', () => {
    expect(parsePageRanges('1-3,5', 10)).toEqual({ ok: true, indices: [0, 1, 2, 4] });
    expect(parsePageRanges('5,1', 10)).toEqual({ ok: true, indices: [4, 0] });
    expect(parsePageRanges('1-2,2-3', 10)).toEqual({ ok: true, indices: [0, 1, 2] });
    expect(parsePageRanges('3-1', 10).ok).toBe(false);
    expect(parsePageRanges('0', 10).ok).toBe(false);
    expect(parsePageRanges('11', 10).ok).toBe(false);
    expect(parsePageRanges('1,,2', 10).ok).toBe(false);
    expect(parsePageRanges('abc', 10).ok).toBe(false);
  });

  it('extracts selected pages into a new PDF', async () => {
    const source = await samplePdf(4);
    const result = await extractPdfPages(source, '4,1-2');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.pages).toBe(3);
    const buffer = result.data.buffer.slice(
      result.data.byteOffset,
      result.data.byteOffset + result.data.byteLength,
    ) as ArrayBuffer;
    expect(await countPdfPages(buffer)).toBe(3);
  });

  it('rejects an out-of-range extraction', async () => {
    const source = await samplePdf(2);
    const result = await extractPdfPages(source, '1-3');
    expect(result.ok).toBe(false);
  });

  it('reorders, rotates and deletes pages', async () => {
    const source = await samplePdf(3);
    const result = await organizePdf(source, [
      { sourceIndex: 2, rotation: 90 },
      { sourceIndex: 0, rotation: 0 },
    ]);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.pages).toBe(2);
    const buffer = result.data.buffer.slice(
      result.data.byteOffset,
      result.data.byteOffset + result.data.byteLength,
    ) as ArrayBuffer;
    const pdf = await PDFDocument.load(buffer);
    expect(pdf.getPageCount()).toBe(2);
    expect(pdf.getPage(0).getRotation().angle).toBe(90);
    expect(pdf.getPage(0).getWidth()).toBe(302);
  });

  it('rejects an empty page list', async () => {
    const source = await samplePdf(1);
    const result = await organizePdf(source, []);
    expect(result.ok).toBe(false);
  });

  it('assembles pages from multiple PDFs with reorder, rotation and selection', async () => {
    const first = await samplePdf(2);
    const second = await samplePdf(3);
    const result = await assembleWorkspacePdf(
      [first, second],
      [
        { docIndex: 1, pageIndex: 2, rotation: 90 },
        { docIndex: 0, pageIndex: 0, rotation: 0 },
      ],
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.pages).toBe(2);
    const buffer = result.data.buffer.slice(
      result.data.byteOffset,
      result.data.byteOffset + result.data.byteLength,
    ) as ArrayBuffer;
    const pdf = await PDFDocument.load(buffer);
    expect(pdf.getPageCount()).toBe(2);
    expect(pdf.getPage(0).getWidth()).toBe(302);
    expect(pdf.getPage(0).getRotation().angle).toBe(90);
    expect(pdf.getPage(1).getWidth()).toBe(300);
  });

  it('rejects empty workspace pages and invalid document indexes', async () => {
    const source = await samplePdf(1);
    expect((await assembleWorkspacePdf([source], [])).ok).toBe(false);
    expect((await assembleWorkspacePdf([], [{ docIndex: 0, pageIndex: 0, rotation: 0 }])).ok).toBe(false);
    expect((await assembleWorkspacePdf([source], [{ docIndex: 2, pageIndex: 0, rotation: 0 }])).ok).toBe(false);
    expect((await assembleWorkspacePdf([source], [{ docIndex: 0, pageIndex: 5, rotation: 0 }])).ok).toBe(false);
  });
});
