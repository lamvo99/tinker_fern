import { describe, expect, it } from 'vitest';
import {
  MAX_EDGE,
  clampQuality,
  compareSizes,
  extensionForFormat,
  linkedHeight,
  linkedWidth,
  mimeForFormat,
  parseDimension,
  planPipelineCanvas,
  planResize,
} from '../../src/lib/image';

describe('image math', () => {
  it('validates dimensions', () => {
    expect(parseDimension('100', 'Width')).toEqual({ ok: true, value: 100 });
    expect(parseDimension('0', 'Width').ok).toBe(false);
    expect(parseDimension('-1', 'Width').ok).toBe(false);
    expect(parseDimension('1.5', 'Width').ok).toBe(false);
    expect(parseDimension('abc', 'Width').ok).toBe(false);
    expect(parseDimension('', 'Width').ok).toBe(false);
    expect(parseDimension(String(MAX_EDGE + 1), 'Width').ok).toBe(false);
    expect(parseDimension(String(MAX_EDGE), 'Width').ok).toBe(true);
  });

  it('plans a contain resize with letterboxing offsets', () => {
    const result = planResize({
      sourceWidth: 200,
      sourceHeight: 100,
      targetWidth: 100,
      targetHeight: 100,
      fit: 'contain',
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.drawWidth).toBe(100);
      expect(result.value.drawHeight).toBe(50);
      expect(result.value.offsetX).toBe(0);
      expect(result.value.offsetY).toBe(25);
    }
  });

  it('plans a cover resize with cropping offsets', () => {
    const result = planResize({
      sourceWidth: 200,
      sourceHeight: 100,
      targetWidth: 100,
      targetHeight: 100,
      fit: 'cover',
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.drawWidth).toBe(200);
      expect(result.value.drawHeight).toBe(100);
      expect(result.value.offsetX).toBe(-50);
      expect(result.value.offsetY).toBe(0);
    }
  });

  it('rejects oversized pixel areas', () => {
    const result = planResize({
      sourceWidth: 100,
      sourceHeight: 100,
      targetWidth: 8000,
      targetHeight: 8000,
      fit: 'contain',
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('40 megapixel');
  });

  it('computes linked dimensions from the source ratio', () => {
    expect(linkedHeight(1920, 1080, 960)).toBe(540);
    expect(linkedHeight(1000, 1001, 500)).toBe(501);
    expect(linkedWidth(1920, 1080, 540)).toBe(960);
    expect(linkedHeight(0, 10, 100)).toBe(1);
  });

  it('compares sizes and flags growth', () => {
    const smaller = compareSizes(1000, 250);
    expect(smaller.savedPercent).toBe(75);
    expect(smaller.isLarger).toBe(false);
    const larger = compareSizes(1000, 1500);
    expect(larger.isLarger).toBe(true);
    expect(larger.savedBytes).toBe(-500);
    expect(compareSizes(0, 10).savedPercent).toBe(0);
  });

  it('clamps quality to the documented range', () => {
    expect(clampQuality(0.5)).toBe(0.5);
    expect(clampQuality(0)).toBe(0.1);
    expect(clampQuality(2)).toBe(1);
    expect(clampQuality(Number.NaN)).toBe(0.8);
  });

  it('maps formats to MIME types and extensions', () => {
    expect(mimeForFormat('jpeg')).toBe('image/jpeg');
    expect(extensionForFormat('jpeg')).toBe('jpg');
    expect(extensionForFormat('webp')).toBe('webp');
    expect(extensionForFormat('avif')).toBe('avif');
  });

  it('keeps source pixels when pipeline resize is disabled and resizes when enabled', () => {
    const original = planPipelineCanvas(640, 480, null);
    expect(original.ok).toBe(true);
    if (original.ok) {
      expect(original.value.canvasWidth).toBe(640);
      expect(original.value.canvasHeight).toBe(480);
      expect(original.value.drawWidth).toBe(640);
    }
    const resized = planPipelineCanvas(640, 480, { width: 320, height: 320, fit: 'contain' });
    expect(resized.ok).toBe(true);
    if (resized.ok) {
      expect(resized.value.canvasWidth).toBe(320);
      expect(resized.value.canvasHeight).toBe(320);
      expect(resized.value.drawWidth).toBe(320);
      expect(resized.value.drawHeight).toBe(240);
      expect(resized.value.offsetY).toBe(40);
    }
  });
});
