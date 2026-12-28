import { describe, expect, it } from 'vitest';
import {
  HEIC_MAX_BYTES,
  clampQuality,
  conversionSummary,
  isHeicCandidate,
  jpgName,
  validateHeicCandidate,
} from '../../src/tools/heic-to-jpg/logic';

describe('HEIC to JPG helpers', () => {
  it('recognizes HEIC and HEIF by extension or MIME type', () => {
    expect(isHeicCandidate({ name: 'IMG_0001.HEIC', type: '' })).toBe(true);
    expect(isHeicCandidate({ name: 'photo.heif', type: 'image/heif' })).toBe(true);
    expect(isHeicCandidate({ name: 'photo.jpg', type: 'image/heic' })).toBe(true);
    expect(isHeicCandidate({ name: 'photo.jpg', type: 'image/jpeg' })).toBe(false);
  });

  it('validates candidate files with clear messages', () => {
    expect(validateHeicCandidate({ name: 'a.heic', type: '', size: 1000 })).toBeNull();
    expect(validateHeicCandidate({ name: 'a.png', type: 'image/png', size: 1000 })).toContain('HEIC');
    expect(validateHeicCandidate({ name: 'a.heic', type: '', size: 0 })).toContain('empty');
    expect(validateHeicCandidate({ name: 'a.heic', type: '', size: HEIC_MAX_BYTES + 1 })).toContain('20 MiB');
  });

  it('builds safe JPG names and avoids collisions', () => {
    const used = new Set<string>();
    expect(jpgName('IMG_0001.HEIC', used)).toBe('IMG_0001.jpg');
    expect(jpgName('IMG_0001.heic', used)).toBe('IMG_0001-2.jpg');
    expect(jpgName('IMG_0001.HEIC', used)).toBe('IMG_0001-3.jpg');
    expect(jpgName('trip:day?.heif', used)).toBe('trip-day-.jpg');
    expect(jpgName('.heic', used)).toBe('image.jpg');
  });

  it('clamps quality and formats conversion summary', () => {
    expect(clampQuality(Number.NaN)).toBe(92);
    expect(clampQuality(10)).toBe(40);
    expect(clampQuality(150)).toBe(100);
    expect(conversionSummary(2, 2, 0)).toContain('2 of 2 photos converted');
    expect(conversionSummary(3, 2, 1)).toContain('1 failed');
  });
});
