import { describe, expect, it } from 'vitest';
import { safeBaseName, savingsPercent, totalBytes, uniqueOutputName } from '../../src/tools/image-batch/logic';

describe('batch image logic', () => {
  it('creates safe output names and avoids collisions', () => {
    expect(safeBaseName('My Photo.JPG')).toBe('My-Photo');
    expect(safeBaseName('a/b:c*?.png')).toBe('a-b-c');
    const used = new Set<string>();
    expect(uniqueOutputName('photo.jpg', 'jpg', used)).toBe('photo-compressed.jpg');
    expect(uniqueOutputName('photo.jpg', 'jpg', used)).toBe('photo-compressed-2.jpg');
    expect(uniqueOutputName('photo.jpg', 'jpg', used)).toBe('photo-compressed-3.jpg');
  });

  it('calculates savings and totals', () => {
    expect(savingsPercent(1000, 400)).toBe(60);
    expect(savingsPercent(0, 0)).toBe(0);
    expect(
      totalBytes([
        { name: 'a', originalBytes: 1000, outputBytes: 400 },
        { name: 'b', originalBytes: 500, outputBytes: 600 },
      ]),
    ).toEqual({ original: 1500, output: 1000 });
  });
});
