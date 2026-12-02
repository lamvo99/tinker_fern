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
