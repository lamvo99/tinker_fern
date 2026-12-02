/** Shared tool UI helpers: status regions, toasts, validation, files, canvas. */
import { downloadBlob, sanitizeFilename } from './download';
import { trackToolStatus } from './analytics';

export type StatusKind = 'idle' | 'info' | 'success' | 'error' | 'warning';

export const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
export const MAX_IMAGE_EDGE = 8192;
export const MAX_IMAGE_PIXELS = 40_000_000;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export type AllowedImageType = (typeof ALLOWED_IMAGE_TYPES)[number];

export function el<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

export function required<T extends Element>(selector: string, root: ParentNode = document): T {
  const found = root.querySelector<T>(selector);
  if (!found) throw new Error(`Missing required element: ${selector}`);
  return found;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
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

const STATUS_ICONS: Record<StatusKind, string> = {
  idle: '',
  info: 'M12 16v-4M12 8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  success: 'M20 6L9 17l-5-5',
  error: 'M12 8v5M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  warning: 'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
};

export function setStatus(target: HTMLElement | null, message: string, kind: StatusKind = 'info'): void {
  trackToolStatus(kind);
  if (!target) return;
  if (!message) {
    target.textContent = '';
    target.className = 'status';
    return;
  }
  const workbench = target.closest<HTMLElement>('.workbench');
  if (workbench) {
    const processing = /(processing|comparing|compressing|converting|resizing|reading file|…)/i.test(message);
    workbench.dataset.state =
      kind === 'success' ? 'success' : kind === 'error' ? 'error' : processing ? 'processing' : 'idle';
  }
  target.textContent = '';
  if (!message) {
    target.className = 'status';
    return;
  }
  target.className = `status status--boxed status--${kind}`;
  if (kind !== 'idle') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', STATUS_ICONS[kind]);
    svg.append(path);
    target.append(svg);
  }
  const span = document.createElement('span');
  span.textContent = message;
  target.append(span);
}

export function showToast(message: string): void {
  let region = document.querySelector<HTMLElement>('.toast-region');
  if (!region) {
    region = document.createElement('div');
    region.className = 'toast-region';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    document.body.append(region);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 2600);
}

export function setFieldError(input: HTMLElement | null, errorEl: HTMLElement | null, message: string): void {
  if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (errorEl) errorEl.textContent = message;
}

export function escapeForMessage(value: string): string {
  return value.length > 80 ? `${value.slice(0, 77)}…` : value;
}

export interface ImageFileInfo {
  file: File;
  width: number;
  height: number;
  source: ImageBitmap | HTMLImageElement;
  type: AllowedImageType;
}

export class ImageValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ImageValidationError';
  }
}

const SIGNATURES: Array<{ type: AllowedImageType; test: (bytes: Uint8Array) => boolean }> = [
  { type: 'image/jpeg', test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  {
    type: 'image/png',
    test: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a,
  },
  {
    type: 'image/webp',
    test: (b) =>
      b[0] === 0x52 &&
      b[1] === 0x49 &&
      b[2] === 0x46 &&
      b[3] === 0x46 &&
      b[8] === 0x57 &&
      b[9] === 0x45 &&
      b[10] === 0x42 &&
      b[11] === 0x50,
  },
];

export function detectImageType(bytes: Uint8Array): AllowedImageType | null {
  const found = SIGNATURES.find((signature) => signature.test(bytes));
  return found ? found.type : null;
}

export async function validateImageFile(file: File): Promise<AllowedImageType> {
  if (file.size === 0) throw new ImageValidationError('That file is empty. Choose an image with content.');
  if (file.size > MAX_IMAGE_BYTES) {
    throw new ImageValidationError(
      `That file is larger than 20 MiB (${formatBytes(file.size)}). Choose a smaller image.`,
    );
  }
  const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const type = detectImageType(head);
  if (!type) {
    throw new ImageValidationError(
      'Unsupported file. Choose a JPG, PNG or WebP image. SVG and animated GIF are not accepted.',
    );
  }
  // Reject animated PNG/WebP, which would silently lose frames on re-encode.
  const probe = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
  const probeText = String.fromCharCode(...probe);
  if (type === 'image/webp' && probeText.includes('ANIM')) {
    throw new ImageValidationError('Animated WebP is not supported. Export a still frame first.');
  }
  if (type === 'image/png' && probeText.includes('acTL')) {
    throw new ImageValidationError('Animated PNG is not supported. Export a still frame first.');
  }
  return type;
}

export async function decodeImageFile(file: File): Promise<ImageFileInfo> {
  const type = await validateImageFile(file);
  let source: ImageBitmap | HTMLImageElement;
  try {
    if (typeof createImageBitmap === 'function') {
      source = await createImageBitmap(file);
    } else {
      source = await loadImageElement(file);
    }
  } catch {
    throw new ImageValidationError('The image could not be decoded. It may be corrupt or use an unsupported encoding.');
  }
  const width = 'width' in source ? source.width : 0;
  const height = 'height' in source ? source.height : 0;
  if (!width || !height) {
    if (source instanceof ImageBitmap) source.close();
    throw new ImageValidationError('The image has no readable dimensions.');
  }
  if (width * height > 80_000_000) {
    if (source instanceof ImageBitmap) source.close();
    throw new ImageValidationError('That image is too large to edit safely in a browser tab.');
  }
  return { file, width, height, source, type };
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('decode failed'));
    };
    image.src = url;
  });
}

export function releaseImage(info: ImageFileInfo | null): void {
  if (info && info.source instanceof ImageBitmap) info.source.close();
}

export interface CanvasResult {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
}

export function createCanvas(width: number, height: number): CanvasResult {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D is unavailable in this browser.');
  return { canvas, ctx };
}

export function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('The browser could not encode this image.'));
          return;
        }
        resolve(blob);
      },
      mime,
      quality,
    );
  });
}

export async function supportsEncoder(mime: string): Promise<boolean> {
  try {
    const { canvas } = createCanvas(2, 2);
    const blob = await canvasToBlob(canvas, mime, 0.8);
    return blob.type === mime;
  } catch {
    return false;
  }
}

export function extensionForMime(mime: string): string {
  switch (mime) {
    case 'image/jpeg':
      return 'jpg';
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'image/avif':
      return 'avif';
    default:
      return 'bin';
  }
}

export function safeImageDownloadName(originalName: string, suffix: string, extension: string): string {
  const base = sanitizeFilename(originalName.replace(/\.[^.]+$/, ''), 'image');
  return `${base}-${suffix}.${extension}`;
}

export function downloadImage(blob: Blob, filename: string): void {
  downloadBlob(filename, blob);
}

export function debounce<T extends (...args: never[]) => void>(fn: T, delay = 180): (...args: Parameters<T>) => void {
  let timer: number | undefined;
  return (...args: Parameters<T>) => {
    if (timer !== undefined) window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}

export function readFileAsText(file: File): Promise<string> {
  return file.text();
}

export function setBusy(button: HTMLButtonElement | null, busy: boolean, label?: string): void {
  if (!button) return;
  if (busy) {
    button.dataset.originalLabel = button.textContent ?? '';
    button.classList.add('is-loading');
    button.setAttribute('aria-busy', 'true');
    if (label) button.textContent = label;
  } else {
    button.classList.remove('is-loading');
    button.removeAttribute('aria-busy');
    const original = button.dataset.originalLabel;
    if (original) button.textContent = original;
    delete button.dataset.originalLabel;
  }
}
