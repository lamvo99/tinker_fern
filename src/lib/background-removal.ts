/**
 * Simple local background removal for solid-colour images.
 * Samples border/corner pixels as the key colour and clears connected pixels
 * within the chosen RGB tolerance. This is intentionally not AI segmentation:
 * it works best on logos, icons, mascots and product shots with a plain backdrop.
 */

export interface RgbaLike {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

export interface BackgroundRemovalResult {
  removedPixels: number;
  background: { r: number; g: number; b: number };
  totalPixels: number;
}

function sampleKeyColor(image: RgbaLike): { r: number; g: number; b: number } {
  const { width, height, data } = image;
  const points = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
    [Math.floor(width / 2), 0],
    [Math.floor(width / 2), height - 1],
    [0, Math.floor(height / 2)],
    [width - 1, Math.floor(height / 2)],
  ] as const;
  let r = 0;
  let g = 0;
  let b = 0;
  let count = 0;
  for (const [x, y] of points) {
    const index = (y * width + x) * 4;
    if ((data[index + 3] ?? 255) < 16) continue;
    r += data[index] ?? 0;
    g += data[index + 1] ?? 0;
    b += data[index + 2] ?? 0;
    count += 1;
  }
  if (count === 0) return { r: 255, g: 255, b: 255 };
  return { r: Math.round(r / count), g: Math.round(g / count), b: Math.round(b / count) };
}

/**
 * Mutates `image.data` by setting the alpha channel of connected background
 * pixels to 0. `tolerance` is a percentage from 0 to 100.
 */
export function removeBackgroundFromImageData(image: RgbaLike, tolerance = 24): BackgroundRemovalResult {
  const { width, height, data } = image;
  const totalPixels = width * height;
  if (width <= 0 || height <= 0 || data.length < totalPixels * 4) {
    return { removedPixels: 0, background: { r: 255, g: 255, b: 255 }, totalPixels: Math.max(0, totalPixels) };
  }

  const background = sampleKeyColor(image);
  const normalized = Math.max(0, Math.min(100, tolerance));
  // A tolerance of 100 spans the full RGB cube diagonal; 24 removes modest JPEG noise.
  const threshold = (normalized / 100) * 320;
  const thresholdSq = threshold * threshold;

  const matches = new Uint8Array(totalPixels);
  for (let index = 0; index < totalPixels; index += 1) {
    const offset = index * 4;
    const alpha = data[offset + 3] ?? 255;
    if (alpha <= 8) {
      matches[index] = 1;
      continue;
    }
    const dr = (data[offset] ?? 0) - background.r;
    const dg = (data[offset + 1] ?? 0) - background.g;
    const db = (data[offset + 2] ?? 0) - background.b;
    if (dr * dr + dg * dg + db * db <= thresholdSq) matches[index] = 1;
  }

  const removed = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  let head = 0;
  let tail = 0;

  const enqueue = (x: number, y: number): void => {
    const index = y * width + x;
    if (removed[index] || !matches[index]) return;
    removed[index] = 1;
    queue[tail] = index;
    tail += 1;
  };

  for (let x = 0; x < width; x += 1) {
    enqueue(x, 0);
    enqueue(x, height - 1);
  }
  for (let y = 1; y < height - 1; y += 1) {
    enqueue(0, y);
    enqueue(width - 1, y);
  }

  while (head < tail) {
    const index = queue[head] ?? 0;
    head += 1;
    const x = index % width;
    const y = Math.floor(index / width);
    if (x > 0) enqueue(x - 1, y);
    if (x < width - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < height - 1) enqueue(x, y + 1);
  }

  let removedPixels = 0;
  for (let index = 0; index < totalPixels; index += 1) {
    if (!removed[index]) continue;
    const offset = index * 4;
    data[offset + 3] = 0;
    removedPixels += 1;
  }

  return { removedPixels, background, totalPixels };
}

/** Browser helper: remove the keyed background from a rendered canvas in place. */
export function removeBackgroundFromCanvas(canvas: HTMLCanvasElement, tolerance = 24): BackgroundRemovalResult {
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable.');
  const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
  const result = removeBackgroundFromImageData(
    { width: canvas.width, height: canvas.height, data: imageData.data },
    tolerance,
  );
  context.putImageData(imageData, 0, 0);
  return result;
}

/** Flatten transparency over a background colour (for JPEG output after removal). */
export function flattenCanvasOntoColor(canvas: HTMLCanvasElement, color: string): HTMLCanvasElement {
  const output = document.createElement('canvas');
  output.width = canvas.width;
  output.height = canvas.height;
  const context = output.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable.');
  context.fillStyle = color;
  context.fillRect(0, 0, output.width, output.height);
  context.drawImage(canvas, 0, 0);
  return output;
}

export function normalizeTolerance(value: number): number {
  if (!Number.isFinite(value)) return 24;
  return Math.max(0, Math.min(100, Math.round(value)));
}
