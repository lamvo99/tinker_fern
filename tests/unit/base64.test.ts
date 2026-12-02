import { describe, expect, it } from 'vitest';
import { decodeBase64, encodeBase64, encodeWithLimit } from '../../src/tools/base64/logic';

describe('base64', () => {
  it('round-trips ASCII', () => {
    expect(encodeBase64('Hello, world!')).toBe('SGVsbG8sIHdvcmxkIQ==');
    const decoded = decodeBase64('SGVsbG8sIHdvcmxkIQ==');
    expect(decoded).toEqual({ ok: true, text: 'Hello, world!' });
  });

  it('round-trips Vietnamese, Unicode and emoji as UTF-8', () => {
    const text = 'Xin chào Việt Nam 👋 日本語';
    const encoded = encodeBase64(text);
    const decoded = decodeBase64(encoded);
    expect(decoded).toEqual({ ok: true, text });
  });

  it('encodes the empty string to empty output', () => {
    expect(encodeBase64('')).toBe('');
    expect(decodeBase64('')).toEqual({ ok: false, error: 'Enter Base64 text to decode.' });
  });

  it('encodes the exact documented string', () => {
    expect(encodeBase64('héllo €')).toBe('aMOpbGxvIOKCrA==');
  });

  it('rejects malformed alphabet and padding', () => {
    expect(decodeBase64('not base64!').ok).toBe(false);
    expect(decodeBase64('abc').ok).toBe(false);
    expect(decodeBase64('====').ok).toBe(false);
    expect(decodeBase64('SGVsbG8').ok).toBe(false);
  });

  it('rejects URL-safe Base64 explicitly', () => {
    const result = decodeBase64('_-8=');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('standard');
  });

  it('rejects bytes that are not valid UTF-8', () => {
    const result = decodeBase64('/w==');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('UTF-8');
  });

  it('handles large text without stack overflow', () => {
    const text = 'abcdefghij'.repeat(20_000);
    const encoded = encodeBase64(text);
    expect(encoded.length).toBeGreaterThan(200_000);
    const decoded = decodeBase64(encoded);
    expect(decoded.ok && decoded.text === text).toBe(true);
  });

  it('enforces the 1 MiB limit', () => {
    const result = encodeWithLimit('a'.repeat(1024 * 1024 + 1));
    expect(result.ok).toBe(false);
  });
});
