import { describe, expect, it } from 'vitest';
import { compareHashes, hashText, hmacText } from '../../src/tools/hash-generator/logic';

describe('hash generator', () => {
  it('matches the documented SHA-256 vector', async () => {
    const result = await hashText('abc', 'SHA-256');
    expect(result).toEqual({
      ok: true,
      value: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    });
  });

  it('matches the documented SHA-1 vector', async () => {
    const result = await hashText('abc', 'SHA-1');
    expect(result.ok && result.value).toBe('a9993e364706816aba3e25717850c26c9cd0d89d');
  });

  it('matches the documented MD5 empty-string vector', async () => {
    const result = await hashText('', 'MD5');
    expect(result.ok && result.value).toBe('d41d8cd98f00b204e9800998ecf8427e');
  });

  it('computes HMAC-SHA256 deterministically', async () => {
    const first = await hmacText('message', 'key', 'SHA-256');
    const second = await hmacText('message', 'key', 'SHA-256');
    expect(first.ok).toBe(true);
    expect(first).toEqual(second);
    if (first.ok) expect(first.value).toMatch(/^[0-9a-f]{64}$/);
  });

  it('rejects an empty HMAC key', async () => {
    expect((await hmacText('message', '', 'SHA-256')).ok).toBe(false);
  });

  it('compares hashes case-insensitively', () => {
    expect(compareHashes('ABC123', 'abc123')).toBe(true);
    expect(compareHashes('abc', 'abd')).toBe(false);
  });
});
