/** PDF creation and merging with pdf-lib (MIT). */
import { PDFDocument, degrees } from 'pdf-lib';

export type PagePreset = 'a4' | 'letter' | 'fit';
export type PageOrientation = 'auto' | 'portrait' | 'landscape';
export type PageFit = 'contain' | 'cover';
export type Margin = 'none' | 'small' | 'large';

export interface ImagePlacementOptions {
  page: PagePreset;
  orientation: PageOrientation;
  margin: Margin;
  fit: PageFit;
}

export interface ImagePlacement {
  pageWidth: number;
  pageHeight: number;
  drawWidth: number;
  drawHeight: number;
  x: number;
  y: number;
}

export interface PdfImage {
  data: ArrayBuffer | Uint8Array;
  width: number;
  height: number;
}

export const PAGE_SIZES = {
  a4: { width: 595.28, height: 841.89 },
  letter: { width: 612, height: 792 },
} as const;

const MARGINS: Record<Margin, number> = { none: 0, small: 18, large: 36 };

export function computeImagePlacement(
  imageWidth: number,
  imageHeight: number,
  options: ImagePlacementOptions,
): ImagePlacement {
  let pageWidth: number;
  let pageHeight: number;
  if (options.page === 'fit') {
    pageWidth = imageWidth;
    pageHeight = imageHeight;
  } else {
    const size = PAGE_SIZES[options.page];
    const landscape =
      options.orientation === 'landscape' || (options.orientation === 'auto' && imageWidth > imageHeight);
    pageWidth = landscape ? size.height : size.width;
    pageHeight = landscape ? size.width : size.height;
  }

  const margin = MARGINS[options.margin];
  const availableWidth = Math.max(1, pageWidth - margin * 2);
  const availableHeight = Math.max(1, pageHeight - margin * 2);
  const scale =
    options.fit === 'cover'
      ? Math.max(availableWidth / imageWidth, availableHeight / imageHeight)
      : Math.min(availableWidth / imageWidth, availableHeight / imageHeight);
  const drawWidth = imageWidth * scale;
  const drawHeight = imageHeight * scale;

  return {
    pageWidth,
    pageHeight,
    drawWidth,
    drawHeight,
    x: (pageWidth - drawWidth) / 2,
    y: (pageHeight - drawHeight) / 2,
  };
}

export async function createImagePdf(
  images: PdfImage[],
  options: ImagePlacementOptions,
  rotation = 0,
): Promise<Uint8Array> {
  if (images.length === 0) throw new Error('Add at least one image.');
  const pdf = await PDFDocument.create();
  for (const image of images) {
    const placement = computeImagePlacement(image.width, image.height, options);
    const page = pdf.addPage([placement.pageWidth, placement.pageHeight]);
    const embedded = await pdf.embedJpg(image.data);
    page.drawImage(embedded, {
      x: placement.x,
      y: placement.y,
      width: placement.drawWidth,
      height: placement.drawHeight,
      rotate: degrees(rotation),
    });
  }
  return pdf.save();
}

export async function mergePdfs(
  buffers: ArrayBuffer[],
): Promise<{ ok: true; data: Uint8Array } | { ok: false; error: string }> {
  if (buffers.length === 0) return { ok: false, error: 'Add at least one PDF.' };
  try {
    const merged = await PDFDocument.create();
    for (const buffer of buffers) {
      let source: PDFDocument;
      try {
        source = await PDFDocument.load(buffer, { ignoreEncryption: false });
      } catch (error) {
        const message = error instanceof Error ? error.message : '';
        if (/encrypt|password/i.test(message)) {
          return { ok: false, error: 'Password-protected PDFs are not supported.' };
        }
        return { ok: false, error: 'One of the files is corrupt or is not a PDF.' };
      }
      const pages = await merged.copyPages(source, source.getPageIndices());
      for (const page of pages) merged.addPage(page);
    }
    return { ok: true, data: await merged.save() };
  } catch {
    return { ok: false, error: 'The PDFs could not be merged.' };
  }
}

export async function countPdfPages(buffer: ArrayBuffer): Promise<number> {
  const pdf = await PDFDocument.load(buffer);
  return pdf.getPageCount();
}

/** Parse a 1-based page selection such as "1-3,5" into sorted, unique page indices. */
export function parsePageRanges(
  expression: string,
  pageCount: number,
): { ok: true; indices: number[] } | { ok: false; error: string } {
  const value = expression.trim();
  if (!value) return { ok: false, error: 'Enter at least one page or range.' };
  const indices: number[] = [];
  for (const part of value.split(',')) {
    const token = part.trim();
    if (!token) return { ok: false, error: 'Remove the empty range near a comma.' };
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(token);
    if (!match) return { ok: false, error: `"${token}" is not a page number or range.` };
    const start = Number(match[1]);
    const end = Number(match[2] ?? match[1]);
    if (start < 1 || end < 1) return { ok: false, error: 'Page numbers start at 1.' };
    if (start > end) return { ok: false, error: `Range "${token}" runs backwards.` };
    if (end > pageCount) return { ok: false, error: `This PDF has ${pageCount} pages; "${token}" is out of range.` };
    for (let page = start; page <= end; page += 1) if (!indices.includes(page - 1)) indices.push(page - 1);
  }
  return { ok: true, indices };
}

export async function extractPdfPages(
  buffer: ArrayBuffer,
  expression: string,
): Promise<{ ok: true; data: Uint8Array; pages: number } | { ok: false; error: string }> {
  try {
    const source = await PDFDocument.load(buffer, { ignoreEncryption: false });
    const parsed = parsePageRanges(expression, source.getPageCount());
    if (!parsed.ok) return parsed;
    const output = await PDFDocument.create();
    const pages = await output.copyPages(source, parsed.indices);
    for (const page of pages) output.addPage(page);
    return { ok: true, data: await output.save(), pages: parsed.indices.length };
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (/encrypt|password/i.test(message)) return { ok: false, error: 'Password-protected PDFs are not supported.' };
    return { ok: false, error: 'That file is corrupt or is not a PDF.' };
  }
}

export interface PdfPageOperation {
  /** Zero-based source page index. */
  sourceIndex: number;
  /** Clockwise rotation added to the page in degrees (0, 90, 180 or 270). */
  rotation: number;
}

export async function organizePdf(
  buffer: ArrayBuffer,
  pages: PdfPageOperation[],
): Promise<{ ok: true; data: Uint8Array; pages: number } | { ok: false; error: string }> {
  if (pages.length === 0) return { ok: false, error: 'Keep at least one page.' };
  try {
    const source = await PDFDocument.load(buffer, { ignoreEncryption: false });
    const pageCount = source.getPageCount();
    if (pages.some((page) => page.sourceIndex < 0 || page.sourceIndex >= pageCount)) {
      return { ok: false, error: 'A page operation points outside this PDF.' };
    }
    const output = await PDFDocument.create();
    const copied = await output.copyPages(
      source,
      pages.map((page) => page.sourceIndex),
    );
    copied.forEach((page, index) => {
      const operation = pages[index];
      const current = page.getRotation().angle;
      const next = (((current + (operation?.rotation ?? 0)) % 360) + 360) % 360;
      page.setRotation(degrees(next));
      output.addPage(page);
    });
    return { ok: true, data: await output.save(), pages: pages.length };
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (/encrypt|password/i.test(message)) return { ok: false, error: 'Password-protected PDFs are not supported.' };
    return { ok: false, error: 'That file is corrupt or is not a PDF.' };
  }
}

export interface WorkspacePageRef {
  /** Index into the workspace document list. */
  docIndex: number;
  /** Zero-based page index inside that document. */
  pageIndex: number;
  /** Clockwise rotation added to the copied page in degrees (0, 90, 180 or 270). */
  rotation: number;
}

/**
 * Assembles pages from one or more PDFs into a new document. This is the shared
 * engine behind merge + reorder/rotate/delete + split-selection in the PDF Workspace.
 */
export async function assembleWorkspacePdf(
  documents: ArrayBuffer[],
  pages: WorkspacePageRef[],
): Promise<{ ok: true; data: Uint8Array; pages: number } | { ok: false; error: string }> {
  if (documents.length === 0) return { ok: false, error: 'Add at least one PDF.' };
  if (pages.length === 0) return { ok: false, error: 'Keep or select at least one page.' };
  try {
    const sources: PDFDocument[] = [];
    for (const buffer of documents) {
      try {
        sources.push(await PDFDocument.load(buffer, { ignoreEncryption: false }));
      } catch (error) {
        const message = error instanceof Error ? error.message : '';
        if (/encrypt|password/i.test(message)) {
          return { ok: false, error: 'Password-protected PDFs are not supported.' };
        }
        return { ok: false, error: 'One of the files is corrupt or is not a PDF.' };
      }
    }
    const output = await PDFDocument.create();
    for (const pageRef of pages) {
      const source = sources[pageRef.docIndex];
      if (!source) return { ok: false, error: 'A page refers to a missing PDF.' };
      const pageCount = source.getPageCount();
      if (pageRef.pageIndex < 0 || pageRef.pageIndex >= pageCount) {
        return { ok: false, error: 'A page operation points outside its PDF.' };
      }
      const [copied] = await output.copyPages(source, [pageRef.pageIndex]);
      if (!copied) return { ok: false, error: 'A page could not be copied.' };
      const current = copied.getRotation().angle;
      const next = (((current + pageRef.rotation) % 360) + 360) % 360;
      copied.setRotation(degrees(next));
      output.addPage(copied);
    }
    return { ok: true, data: await output.save(), pages: pages.length };
  } catch {
    return { ok: false, error: 'The PDF workspace could not be assembled.' };
  }
}
