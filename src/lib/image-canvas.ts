/** Canvas rendering helpers for the image tools. */
import type { ImageFileInfo } from './tool-ui';

export interface DrawOptions {
  canvasWidth: number;
  canvasHeight: number;
  drawWidth: number;
  drawHeight: number;
  offsetX: number;
  offsetY: number;
  /** Fill color for flattening transparency (JPEG). Null keeps alpha. */
  background: string | null;
}

export function drawToCanvas(source: CanvasImageSource, options: DrawOptions): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = options.canvasWidth;
  canvas.height = options.canvasHeight;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable.');
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  if (options.background) {
    context.fillStyle = options.background;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(source, options.offsetX, options.offsetY, options.drawWidth, options.drawHeight);
  return canvas;
}

export function drawOriginal(info: ImageFileInfo): HTMLCanvasElement {
  return drawToCanvas(info.source, {
    canvasWidth: info.width,
    canvasHeight: info.height,
    drawWidth: info.width,
    drawHeight: info.height,
    offsetX: 0,
    offsetY: 0,
    background: null,
  });
}

export function encodeCanvas(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('The browser could not encode this image.'));
          return;
        }
        if (blob.type !== mime) {
          reject(new Error(`This browser cannot encode ${mime}. Choose another output format.`));
          return;
        }
        resolve(blob);
      },
      mime,
      quality,
    );
  });
}

export function setPreviewImage(image: HTMLImageElement, url: string | null): void {
  if (url) {
    image.src = url;
    image.hidden = false;
  } else {
    image.removeAttribute('src');
    image.hidden = true;
  }
}

export function bytesLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value >= 100 ? Math.round(value) : value.toFixed(value >= 10 ? 1 : 2)} ${units[index]}`;
}
