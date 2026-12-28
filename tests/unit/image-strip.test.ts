import { describe, expect, it } from 'vitest';
import {
  minimalOrientationTiff,
  stripImageBytes,
  stripJpegMetadata,
  stripPngMetadata,
  stripWebpMetadata,
} from '../../src/lib/image-strip';

function jpegWithExif(orientation: number): Uint8Array {
  const tiff = minimalOrientationTiff(orientation);
  const payloadLength = 6 + tiff.length;
  const app1 = new Uint8Array(4 + payloadLength);
  app1.set([0xff, 0xe1, ((payloadLength + 2) >> 8) & 0xff, (payloadLength + 2) & 0xff]);
  app1.set([0x45, 0x78, 0x69, 0x66, 0x00, 0x00], 4);
  app1.set(tiff, 10);
  const comment = new Uint8Array([0xff, 0xfe, 0x00, 0x08, 0x73, 0x65, 0x63, 0x72, 0x65, 0x74]);
  const sos = new Uint8Array([0xff, 0xda, 0x00, 0x02, 0x11, 0x22, 0xff, 0xd9]);
  return new Uint8Array([0xff, 0xd8, ...app1, ...comment, ...sos]);
}

function pngChunk(type: string, data: Uint8Array): Uint8Array {
  const chunk = new Uint8Array(12 + data.length);
  const length = data.length;
  chunk.set([(length >>> 24) & 0xff, (length >>> 16) & 0xff, (length >>> 8) & 0xff, length & 0xff]);
  chunk.set(Array.from(type, (char) => char.charCodeAt(0)), 4);
  chunk.set(data, 8);
  return chunk;
}

function webpChunk(fourcc: string, data: Uint8Array): Uint8Array {
  const padding = data.length % 2;
  const chunk = new Uint8Array(8 + data.length + padding);
  const length = data.length;
  chunk.set([length & 0xff, (length >>> 8) & 0xff, (length >>> 16) & 0xff, (length >>> 24) & 0xff], 4);
  chunk.set(Array.from(fourcc, (char) => char.charCodeAt(0)), 0);
  chunk.set(data, 8);
  return chunk;
}

describe('lossless image metadata stripping', () => {
  it('removes JPEG EXIF/comment but keeps orientation and scan data', () => {
    const input = jpegWithExif(6);
    const output = stripJpegMetadata(input);
    const decoded = new TextDecoder().decode(output);
    expect(decoded).not.toContain('secret');
    expect(decoded.match(/Exif/g)?.length).toBe(1);
    expect(output.length).toBeLessThan(input.length);
    expect(Array.from(output.slice(-8))).toEqual([0xff, 0xda, 0x00, 0x02, 0x11, 0x22, 0xff, 0xd9]);
    expect(readOrientation(output)).toBe(6);
  });

  it('omits orientation EXIF when the source has normal orientation', () => {
    const output = stripJpegMetadata(jpegWithExif(1));
    expect(readOrientation(output)).toBeNull();
    expect(new TextDecoder().decode(output)).not.toContain('Exif');
  });

  it('strips PNG text and eXIf chunks while preserving pixel chunks', () => {
    const signature = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const ihdr = pngChunk('IHDR', new Uint8Array([1, 2, 3]));
    const text = pngChunk('tEXt', new TextEncoder().encode('Author\0someone'));
    const idat = pngChunk('IDAT', new Uint8Array([9, 8, 7]));
    const iend = pngChunk('IEND', new Uint8Array());
    const input = new Uint8Array([...signature, ...ihdr, ...text, ...idat, ...iend]);
    const output = stripPngMetadata(input);
    expect(new TextDecoder().decode(output)).not.toContain('Author');
    expect(new TextDecoder().decode(output)).toContain('IDAT');
    expect(output.length).toBe(input.length - text.length);
  });

  it('strips WebP EXIF metadata and preserves orientation minimally', () => {
    const tiff = minimalOrientationTiff(8);
    const chunk = webpChunk('EXIF', tiff);
    const xmp = webpChunk('XMP ', new Uint8Array([9, 9, 9, 9, 9, 9]));
    const vp8 = webpChunk('VP8 ', new Uint8Array([1, 2, 3, 4]));
    const body = new Uint8Array([...chunk, ...xmp, ...vp8]);
    const input = new Uint8Array(12 + body.length);
    input.set(Array.from('RIFF', (c) => c.charCodeAt(0)), 0);
    input.set(Array.from('WEBP', (c) => c.charCodeAt(0)), 8);
    input.set(body, 12);
    const output = stripWebpMetadata(input);
    expect(new TextDecoder().decode(output)).toContain('VP8 ');
    expect(new TextDecoder().decode(output)).toContain('EXIF');
    expect(readTiffOrientationFromWebp(output)).toBe(8);
    expect(output.length).toBeLessThan(input.length);
  });

  it('detects format and strips generic containers', () => {
    expect(stripImageBytes(jpegWithExif(3)).format).toBe('jpeg');
    expect(() => stripImageBytes(new Uint8Array([1, 2, 3]))).toThrow();
  });
});

function readTiffOrientationFromWebp(webp: Uint8Array): number | null {
  let position = 12;
  while (position + 8 <= webp.length) {
    const fourcc = String.fromCharCode(webp[position]!, webp[position + 1]!, webp[position + 2]!, webp[position + 3]!);
    const size = webp[position + 4]! | (webp[position + 5]! << 8) | (webp[position + 6]! << 16) | (webp[position + 7]! << 24);
    const data = webp.slice(position + 8, position + 8 + size);
    if (fourcc === 'EXIF' && data.length >= 20) {
      if (String.fromCharCode(data[0]!, data[1]!) === 'MM' && data[2] === 0 && data[3] === 42) {
        return (data[18]! << 8) | data[19]!;
      }
    }
    position += 8 + size + (size % 2);
  }
  return null;
}

function readOrientation(jpeg: Uint8Array): number | null {
  let position = 2;
  while (position + 4 <= jpeg.length) {
    if (jpeg[position] !== 0xff) return null;
    const marker = jpeg[position + 1]!;
    if (marker === 0xda || marker === 0xd9) return null;
    const length = (jpeg[position + 2]! << 8) | jpeg[position + 3]!;
    if (marker === 0xe1) {
      const payload = jpeg.slice(position + 4, position + 2 + length);
      if (String.fromCharCode(...payload.slice(0, 6)) === 'Exif\0\0') {
        const tiff = payload.slice(6);
        if (String.fromCharCode(tiff[0]!, tiff[1]!) === 'MM' && tiff[2] === 0 && tiff[3] === 42) {
          return (tiff[18]! << 8) | tiff[19]!;
        }
      }
    }
    position += 2 + length;
  }
  return null;
}
