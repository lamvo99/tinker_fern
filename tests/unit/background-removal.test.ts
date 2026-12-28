import { describe, expect, it } from 'vitest';
import { normalizeTolerance, removeBackgroundFromImageData, type RgbaLike } from '../../src/lib/background-removal';

function makeImage(
  width: number,
  height: number,
  pixel: (x: number, y: number) => [number, number, number, number],
): RgbaLike {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [r, g, b, a] = pixel(x, y);
      const index = (y * width + x) * 4;
      data[index] = r;
      data[index + 1] = g;
      data[index + 2] = b;
      data[index + 3] = a;
    }
  }
  return { width, height, data };
}

function alphaAt(image: RgbaLike, x: number, y: number): number {
  return image.data[(y * image.width + x) * 4 + 3] ?? -1;
}

describe('simple background removal', () => {
  it('removes border-connected background and keeps the foreground opaque', () => {
    const image = makeImage(5, 5, (x, y) =>
      x >= 1 && x <= 3 && y >= 1 && y <= 3 ? [220, 30, 30, 255] : [240, 240, 240, 255],
    );
    const result = removeBackgroundFromImageData(image, 10);
    expect(result.totalPixels).toBe(25);
    expect(result.removedPixels).toBe(16);
    expect(result.background).toEqual({ r: 240, g: 240, b: 240 });
    expect(alphaAt(image, 0, 0)).toBe(0);
    expect(alphaAt(image, 4, 4)).toBe(0);
    expect(alphaAt(image, 2, 2)).toBe(255);
    expect(alphaAt(image, 1, 1)).toBe(255);
  });

  it('leaves an enclosed background-coloured pocket untouched', () => {
    const image = makeImage(7, 7, (x, y) => {
      const edge = x === 0 || y === 0 || x === 6 || y === 6;
      const ring = x === 2 || y === 2 || x === 4 || y === 4;
      if (edge) return [250, 250, 250, 255];
      if (ring) return [20, 20, 20, 255];
      return [250, 250, 250, 255];
    });
    const result = removeBackgroundFromImageData(image, 8);
    expect(alphaAt(image, 0, 0)).toBe(0);
    expect(alphaAt(image, 3, 3)).toBe(255);
    expect(result.removedPixels).toBeGreaterThan(0);
    expect(result.removedPixels).toBeLessThan(49);
  });

  it('respects the tolerance for near-background colours', () => {
    const low = makeImage(3, 3, (x, y) => (x === 1 && y === 1 ? [200, 200, 200, 255] : [240, 240, 240, 255]));
    const high = makeImage(3, 3, (x, y) => (x === 1 && y === 1 ? [200, 200, 200, 255] : [240, 240, 240, 255]));
    const lowResult = removeBackgroundFromImageData(low, 8);
    const highResult = removeBackgroundFromImageData(high, 30);
    expect(lowResult.removedPixels).toBe(8);
    expect(alphaAt(low, 1, 1)).toBe(255);
    expect(highResult.removedPixels).toBe(9);
    expect(alphaAt(high, 1, 1)).toBe(0);
  });

  it('keeps transparent pixels transparent and rejects empty images safely', () => {
    const transparent = makeImage(2, 2, () => [0, 0, 0, 0]);
    const result = removeBackgroundFromImageData(transparent, 20);
    expect(result.removedPixels).toBe(4);
    expect(
      removeBackgroundFromImageData({ width: 0, height: 0, data: new Uint8ClampedArray() }, 20).removedPixels,
    ).toBe(0);
    expect(normalizeTolerance(150)).toBe(100);
    expect(normalizeTolerance(Number.NaN)).toBe(24);
  });
});
