import { describe, expect, it } from 'vitest';
import { extensionForMime, flattenExif } from '../../src/lib/exif';

describe('exif helpers', () => {
  it('maps known fields and skips empty values', () => {
    const fields = flattenExif({
      Make: 'Canon',
      Model: 'EOS',
      ISO: 400,
      DateTimeOriginal: new Date('2026-01-02T03:04:05Z'),
      GPSLatitude: undefined,
      Empty: '',
    });
    expect(fields).toContainEqual({ label: 'Camera make', value: 'Canon' });
    expect(fields).toContainEqual({ label: 'ISO', value: '400' });
    expect(fields).toContainEqual({ label: 'Taken at', value: '2026-01-02T03:04:05.000Z' });
    expect(fields.some((field) => field.label === 'GPS latitude')).toBe(false);
    expect(fields.some((field) => field.label === 'Empty')).toBe(false);
  });

  it('formats arrays and objects without throwing', () => {
    const fields = flattenExif({ GPSLatitude: [51, 30, 0], Custom: { a: 1 } });
    expect(fields).toContainEqual({ label: 'GPS latitude', value: '51, 30, 0' });
    expect(fields).toContainEqual({ label: 'Custom', value: '{"a":1}' });
  });

  it('maps output extensions', () => {
    expect(extensionForMime('image/jpeg')).toBe('jpg');
    expect(extensionForMime('image/webp')).toBe('webp');
    expect(extensionForMime('image/png')).toBe('png');
    expect(extensionForMime('application/octet-stream')).toBe('png');
  });
});
