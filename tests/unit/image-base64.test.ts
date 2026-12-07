import { describe, expect, it } from 'vitest';
import { buildImageOutput, bytesToBase64, outputExtension } from '../../src/tools/image-base64/logic';

describe('image to base64', () => {
  it('encodes bytes without corrupting them', () => {
    expect(bytesToBase64(new TextEncoder().encode('Man'))).toBe('TWFu');
    expect(bytesToBase64(new Uint8Array([0, 255, 128]))).toBe('AP+A');
  });

  it('encodes a payload larger than the chunk size', () => {
    const bytes = new Uint8Array(70_000).fill(65);
    const encoded = bytesToBase64(bytes);
    expect(encoded.length).toBe(Math.ceil(bytes.length / 3) * 4);
    expect(encoded.startsWith('QUFB')).toBe(true);
  });

  it('builds each output format', () => {
    expect(buildImageOutput('QUJD', 'image/png', 'dataurl', 'x')).toBe('data:image/png;base64,QUJD');
    expect(buildImageOutput('QUJD', 'image/png', 'raw', 'x')).toBe('QUJD');
    expect(buildImageOutput('QUJD', 'image/png', 'css', 'x')).toContain('background-image: url("data:image/png');
    expect(buildImageOutput('QUJD', 'image/png', 'html', 'x')).toContain('<img src="data:image/png');
  });

  it('escapes quotes in the HTML alt text', () => {
    const html = buildImageOutput('QUJD', 'image/png', 'html', 'a"b');
    expect(html).toContain('alt="a&quot;b"');
  });

  it('returns sensible extensions', () => {
    expect(outputExtension('dataurl')).toBe('txt');
    expect(outputExtension('css')).toBe('css');
    expect(outputExtension('html')).toBe('html');
  });
});
