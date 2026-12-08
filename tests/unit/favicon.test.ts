import { describe, expect, it } from 'vitest';
import { buildIco, headSnippet, manifestJson } from '../../src/lib/favicon';

describe('favicon helpers', () => {
  it('writes a PNG-based ICO header and directory', () => {
    const pngs = [16, 32, 48].map((size) => ({ size, png: new Uint8Array([size, 0, 0, 0]) }));
    const ico = buildIco(pngs);
    const view = new DataView(ico.buffer);
    expect(view.getUint16(0, true)).toBe(0);
    expect(view.getUint16(2, true)).toBe(1);
    expect(view.getUint16(4, true)).toBe(3);
    expect(ico[6]).toBe(16);
    expect(ico[22]).toBe(32);
    expect(ico[38]).toBe(48);
    expect(view.getUint32(18, true)).toBe(6 + 3 * 16);
    expect(ico.byteLength).toBe(6 + 3 * 16 + 12);
  });

  it('rejects empty and oversized directories', () => {
    expect(() => buildIco([])).toThrow();
    expect(() => buildIco(Array.from({ length: 256 }, () => ({ size: 16, png: new Uint8Array() })))).toThrow();
  });

  it('ships a manifest and head snippet', () => {
    expect(manifestJson()).toContain('android-chrome-512x512.png');
    expect(headSnippet()).toContain('rel="manifest"');
  });
});
