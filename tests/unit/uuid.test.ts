import { describe, expect, it } from 'vitest';
import {
  UUID_V4_PATTERN,
  UUID_V7_PATTERN,
  generateUuidV4,
  generateUuidV7,
  generateUuids,
  parseCount,
  uuidFromBytes,
  uuidV7FromBytes,
} from '../../src/tools/uuid/logic';

describe('uuid generator', () => {
  it('sets version 4 and RFC variant bits from bytes', () => {
    const uuid = uuidFromBytes(new Uint8Array(16).fill(0xff));
    expect(uuid).toBe('ffffffff-ffff-4fff-bfff-ffffffffffff');
    expect(uuid).toMatch(UUID_V4_PATTERN);
  });

  it('generates canonical version 4 UUIDs', () => {
    for (let index = 0; index < 50; index += 1) {
      const uuid = generateUuidV4();
      expect(uuid).toMatch(UUID_V4_PATTERN);
      expect(uuid[14]).toBe('4');
      expect(['8', '9', 'a', 'b']).toContain(uuid[19]);
    }
  });

  it('supports an injected byte source', () => {
    const uuid = generateUuidV4((bytes) => bytes.fill(0x00));
    expect(uuid).toBe('00000000-0000-4000-8000-000000000000');
  });

  it('validates the count bounds', () => {
    expect(parseCount(1)).toEqual({ ok: true, count: 1 });
    expect(parseCount(100)).toEqual({ ok: true, count: 100 });
    expect(parseCount(0).ok).toBe(false);
    expect(parseCount(101).ok).toBe(false);
    expect(parseCount('2.5').ok).toBe(false);
    expect(parseCount('abc').ok).toBe(false);
    expect(parseCount('').ok).toBe(false);
  });

  it('generates the requested number of unique values', () => {
    const values = generateUuids(100);
    expect(values).toHaveLength(100);
    expect(new Set(values).size).toBe(100);
    expect(values.every((value) => UUID_V4_PATTERN.test(value))).toBe(true);
  });

  it('rejects counts outside the bound at generation time', () => {
    expect(() => generateUuids(0)).toThrow();
    expect(() => generateUuids(101)).toThrow();
  });

  it('builds version 7 UUIDs from a millisecond timestamp', () => {
    const uuid = uuidV7FromBytes(new Uint8Array(16), 1_700_000_000_000);
    expect(uuid).toBe('018bcfe5-6800-7000-8000-000000000000');
    expect(uuid).toMatch(UUID_V7_PATTERN);
  });

  it('generates sortable version 7 values', () => {
    const first = generateUuidV7(1_700_000_000_000, (bytes) => bytes.fill(1));
    const second = generateUuidV7(1_700_000_001_000, (bytes) => bytes.fill(1));
    expect(first).toMatch(UUID_V7_PATTERN);
    expect(first < second).toBe(true);
    expect(first.slice(0, 13)).toBe('018bcfe5-6800');
  });
});
