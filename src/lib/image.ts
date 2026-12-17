/** Pure image-tool math and validation (no DOM access). */

export const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
export const MAX_EDGE = 8192;
export const MAX_PIXELS = 40_000_000;

export interface ResizeRequest {
  sourceWidth: number;
  sourceHeight: number;
  targetWidth: number;
  targetHeight: number;
  fit: 'contain' | 'cover';
}

export interface ResizePlan {
  canvasWidth: number;
  canvasHeight: number;
  drawWidth: number;
  drawHeight: number;
  offsetX: number;
  offsetY: number;
}

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function parseDimension(raw: string, label: string): Result<number> {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: `${label} is required.` };
  if (!/^\d+$/.test(trimmed)) return { ok: false, error: `${label} must be a whole number of pixels.` };
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 1) return { ok: false, error: `${label} must be at least 1 pixel.` };
  if (value > MAX_EDGE) return { ok: false, error: `${label} cannot exceed ${MAX_EDGE} pixels.` };
  return { ok: true, value };
}

export function planResize(request: ResizeRequest): Result<ResizePlan> {
  const { sourceWidth, sourceHeight, targetWidth, targetHeight, fit } = request;
  if (!Number.isFinite(sourceWidth) || !Number.isFinite(sourceHeight) || sourceWidth < 1 || sourceHeight < 1) {
    return { ok: false, error: 'The source image has invalid dimensions.' };
  }
  const widthCheck = parseDimension(String(targetWidth), 'Width');
  if (!widthCheck.ok) return widthCheck;
  const heightCheck = parseDimension(String(targetHeight), 'Height');
  if (!heightCheck.ok) return heightCheck;

  if (targetWidth * targetHeight > MAX_PIXELS) {
    return { ok: false, error: 'That output size exceeds the 40 megapixel safety limit.' };
  }

  const scale =
    fit === 'cover'
      ? Math.max(targetWidth / sourceWidth, targetHeight / sourceHeight)
      : Math.min(targetWidth / sourceWidth, targetHeight / sourceHeight);

  const drawWidth = Math.max(1, Math.round(sourceWidth * scale));
  const drawHeight = Math.max(1, Math.round(sourceHeight * scale));

  return {
    ok: true,
    value: {
      canvasWidth: targetWidth,
      canvasHeight: targetHeight,
      drawWidth,
      drawHeight,
      offsetX: Math.round((targetWidth - drawWidth) / 2),
      offsetY: Math.round((targetHeight - drawHeight) / 2),
    },
  };
}

export function linkedHeight(sourceWidth: number, sourceHeight: number, width: number): number {
  if (sourceWidth <= 0) return 1;
  return Math.max(1, Math.round((width * sourceHeight) / sourceWidth));
}

export function linkedWidth(sourceWidth: number, sourceHeight: number, height: number): number {
  if (sourceHeight <= 0) return 1;
  return Math.max(1, Math.round((height * sourceWidth) / sourceHeight));
}

export interface SizeComparison {
  originalBytes: number;
  outputBytes: number;
  savedBytes: number;
  savedPercent: number;
  isLarger: boolean;
}

export function compareSizes(originalBytes: number, outputBytes: number): SizeComparison {
  const savedBytes = originalBytes - outputBytes;
  const savedPercent = originalBytes > 0 ? (savedBytes / originalBytes) * 100 : 0;
  return {
    originalBytes,
    outputBytes,
    savedBytes,
    savedPercent,
    isLarger: savedBytes < 0,
  };
}

export function clampQuality(value: number): number {
  if (!Number.isFinite(value)) return 0.8;
  return Math.min(1, Math.max(0.1, value));
}

export function extensionForFormat(format: 'jpeg' | 'png' | 'webp' | 'avif'): string {
  return format === 'jpeg' ? 'jpg' : format;
}

export function mimeForFormat(format: 'jpeg' | 'png' | 'webp' | 'avif'): string {
  return `image/${format}`;
}

export interface PipelineResizeOptions {
  width: number;
  height: number;
  fit: 'contain' | 'cover';
}

/** Resolves the canvas plan for the multi-step image pipeline. Null resize keeps source pixels. */
export function planPipelineCanvas(
  sourceWidth: number,
  sourceHeight: number,
  resize: PipelineResizeOptions | null,
): Result<ResizePlan> {
  if (!resize) {
    if (!Number.isFinite(sourceWidth) || !Number.isFinite(sourceHeight) || sourceWidth < 1 || sourceHeight < 1) {
      return { ok: false, error: 'The source image has invalid dimensions.' };
    }
    return {
      ok: true,
      value: {
        canvasWidth: sourceWidth,
        canvasHeight: sourceHeight,
        drawWidth: sourceWidth,
        drawHeight: sourceHeight,
        offsetX: 0,
        offsetY: 0,
      },
    };
  }
  return planResize({
    sourceWidth,
    sourceHeight,
    targetWidth: resize.width,
    targetHeight: resize.height,
    fit: resize.fit,
  });
}
