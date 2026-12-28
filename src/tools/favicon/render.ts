import { canvasToBlob, decodeImageFile, ImageValidationError, validateImageFile } from '../../lib/tool-ui';

export interface IconSource {
  width: number;
  height: number;
  image: CanvasImageSource;
  type: string;
  name: string;
  bytes: number;
  release: () => void;
}

export type IconShape = 'opaque' | 'rounded' | 'rounded-soft' | 'circle' | 'foreground' | 'web' | 'mascot';

export interface IconRenderOptions {
  zoom: number;
  background: string;
}

const MAX_SVG_BYTES = 10 * 1024 * 1024;

function parseSvgLength(value: string | null): number {
  if (!value) return 0;
  const match = /^\s*([0-9]+(?:\.[0-9]+)?)(?:px)?\s*$/i.exec(value);
  const parsed = match ? Number(match[1]) : Number.NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function parseViewBox(value: string | null): { width: number; height: number } | null {
  if (!value) return null;
  const parts = value
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isFinite(part))) return null;
  const [, , width, height] = parts;
  if (!width || !height || width <= 0 || height <= 0) return null;
  return { width, height };
}

async function loadSvgSource(file: File): Promise<IconSource> {
  if (file.size > MAX_SVG_BYTES) {
    throw new ImageValidationError(`That SVG is larger than the 10 MiB limit (${file.size} bytes).`);
  }
  const text = await file.text();
  const documentNode = new DOMParser().parseFromString(text, 'image/svg+xml');
  if (documentNode.querySelector('parsererror')) {
    throw new ImageValidationError('The SVG could not be parsed. Check that the file is valid XML.');
  }
  const root = documentNode.documentElement;
  if (!root || root.tagName.toLowerCase() !== 'svg') {
    throw new ImageValidationError('Unsupported SVG file. Choose an SVG with a root <svg> element.');
  }

  // Remove executable/scriptable surface before rasterising. The SVG is drawn as
  // an image, never inserted into the page DOM.
  for (const script of Array.from(root.querySelectorAll('script'))) script.remove();
  for (const element of Array.from(root.querySelectorAll('*'))) {
    for (const attribute of Array.from(element.attributes)) {
      if (/^on/i.test(attribute.name) || /^\s*javascript:/i.test(attribute.value)) {
        element.removeAttribute(attribute.name);
      }
    }
  }
  const viewBox = parseViewBox(root.getAttribute('viewBox'));
  const width = parseSvgLength(root.getAttribute('width')) || viewBox?.width || 512;
  const height = parseSvgLength(root.getAttribute('height')) || viewBox?.height || 512;
  root.setAttribute('width', String(width));
  root.setAttribute('height', String(height));

  const serialized = new XMLSerializer().serializeToString(root);
  const url = URL.createObjectURL(new Blob([serialized], { type: 'image/svg+xml' }));
  const image = new Image();
  image.decoding = 'async';
  try {
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('The SVG could not be rendered in this browser.'));
      image.src = url;
    });
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
  return {
    width,
    height,
    image,
    type: 'image/svg+xml',
    name: file.name,
    bytes: file.size,
    release: () => {
      image.src = '';
      URL.revokeObjectURL(url);
    },
  };
}

export async function loadIconSource(file: File): Promise<IconSource> {
  const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name);
  if (isSvg) return loadSvgSource(file);
  await validateImageFile(file);
  const decoded = await decodeImageFile(file);
  const image = decoded.source;
  return {
    width: decoded.width,
    height: decoded.height,
    image,
    type: decoded.type,
    name: file.name,
    bytes: file.size,
    release: () => {
      if (image instanceof ImageBitmap) image.close();
    },
  };
}

function roundedRectPath(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.lineTo(x + width - r, y);
  context.quadraticCurveTo(x + width, y, x + width, y + r);
  context.lineTo(x + width, y + height - r);
  context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  context.lineTo(x + r, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - r);
  context.lineTo(x, y + r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.closePath();
}

interface ShapeStyle {
  fillBackground: boolean;
  contentScale: number;
  cornerRadius?: number;
  circle?: boolean;
}

const SHAPE_STYLES: Record<IconShape, ShapeStyle> = {
  opaque: { fillBackground: true, contentScale: 0.82 },
  rounded: { fillBackground: true, contentScale: 0.82, cornerRadius: 0.22 },
  'rounded-soft': { fillBackground: true, contentScale: 0.82, cornerRadius: 0.13 },
  circle: { fillBackground: true, contentScale: 0.82, circle: true },
  foreground: { fillBackground: false, contentScale: 0.66 },
  web: { fillBackground: false, contentScale: 1 },
  mascot: { fillBackground: false, contentScale: 0.86 },
};

/** Render one square icon locally using Canvas 2D. Full frame is always preserved. */
export function renderIconCanvas(
  source: IconSource,
  size: number,
  shape: IconShape,
  options: IconRenderOptions,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable in this browser.');

  const style = SHAPE_STYLES[shape];
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.clearRect(0, 0, size, size);

  context.save();
  if (style.circle) {
    context.beginPath();
    context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    context.closePath();
  } else if (style.cornerRadius) {
    roundedRectPath(context, 0, 0, size, size, size * style.cornerRadius);
  }
  if (style.circle || style.cornerRadius) context.clip();

  if (style.fillBackground) {
    context.fillStyle = options.background;
    context.fillRect(0, 0, size, size);
  }

  const zoom = Math.min(30, Math.max(-30, Number.isFinite(options.zoom) ? options.zoom : 0));
  const factor = 1 + zoom / 100;
  const target = size * style.contentScale * factor;
  const scale = Math.min(target / source.width, target / source.height);
  const width = source.width * scale;
  const height = source.height * scale;
  context.drawImage(source.image, (size - width) / 2, (size - height) / 2, width, height);
  context.restore();
  return canvas;
}

export async function canvasToPngBytes(canvas: HTMLCanvasElement): Promise<Uint8Array> {
  const blob = await canvasToBlob(canvas, 'image/png');
  return new Uint8Array(await blob.arrayBuffer());
}

export async function canvasToPreviewUrl(canvas: HTMLCanvasElement, format: 'png' | 'webp'): Promise<string> {
  const mime = format === 'webp' ? 'image/webp' : 'image/png';
  const blob = await canvasToBlob(canvas, mime, format === 'webp' ? 0.92 : undefined);
  return URL.createObjectURL(blob);
}
