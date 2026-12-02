import { describe, expect, it } from 'vitest';
import { analyzeUrl, buildUrl, decodeUrl, encodeUrl } from '../../src/tools/url-encoder/logic';

describe('url encoder/decoder', () => {
  it('encodes component mode with the documented vector', () => {
    expect(encodeUrl('a b&c=d/é', 'component')).toBe('a%20b%26c%3Dd%2F%C3%A9');
  });

  it('keeps URL structure in full mode', () => {
    expect(encodeUrl('https://example.com/a b?q=x y', 'full')).toBe('https://example.com/a%20b?q=x%20y');
  });

  it('encodes form spaces as plus and decodes both forms', () => {
    expect(encodeUrl('a b', 'form')).toBe('a+b');
    expect(decodeUrl('a+b', 'form')).toEqual({ ok: true, text: 'a b' });
    expect(decodeUrl('a%20b', 'component')).toEqual({ ok: true, text: 'a b' });
  });

  it('round-trips Unicode', () => {
    const value = 'Xin chào 👋 / ? & =';
    const encoded = encodeUrl(value, 'component');
    expect(decodeUrl(encoded, 'component')).toEqual({ ok: true, text: value });
  });

  it('rejects malformed percent sequences', () => {
    const result = decodeUrl('%E0%A4%A', 'component');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('Malformed');
  });

  it('analyses duplicate query parameters', () => {
    const result = analyzeUrl('https://example.com/path?x=1&x=2#top');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.host).toBe('example.com');
      expect(result.value.params).toEqual([
        { key: 'x', value: '1' },
        { key: 'x', value: '2' },
      ]);
    }
  });

  it('rejects incomplete URLs', () => {
    expect(analyzeUrl('example.com').ok).toBe(false);
  });

  it('rebuilds a URL preserving parameter order', () => {
    const result = analyzeUrl('https://example.com/?a=1&b=2');
    if (!result.ok) throw new Error('parse failed');
    expect(buildUrl(result.value.href, result.value.params)).toBe('https://example.com/?a=1&b=2');
  });
});
