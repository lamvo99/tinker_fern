/**
 * Lossless metadata segment stripping for JPEG, PNG and WebP.
 *
 * Re-encoding drops pixels through canvas compression; these helpers instead
 * copy image data untouched and remove metadata containers. A minimal EXIF
 * block containing only the Orientation tag is re-inserted when needed so
 * photo rotation is preserved after GPS/camera/XMP removal.
 */
export type StrippableImageFormat = 'jpeg' | 'png' | 'webp';

export interface StrippedImageBytes {
  bytes: Uint8Array;
  format: StrippableImageFormat;
}

function startsWith(bytes: Uint8Array, prefix: number[], offset = 0): boolean {
  if (bytes.length < offset + prefix.length) return false;
  return prefix.every((value, index) => bytes[offset + index] === value);
}

function startsWithAscii(bytes: Uint8Array, text: string, offset = 0): boolean {
  return startsWith(bytes, Array.from(text, (char) => char.charCodeAt(0)), offset);
}

function readU16(bytes: Uint8Array, offset: number, little: boolean): number {
  return little ? bytes[offset]! | (bytes[offset + 1]! << 8) : (bytes[offset]! << 8) | bytes[offset + 1]!;
}

function readU32(bytes: Uint8Array, offset: number, little: boolean): number {
  if (little) {
    return (
      (bytes[offset]! | (bytes[offset + 1]! << 8) | (bytes[offset + 2]! << 16) | (bytes[offset + 3]! << 24)) >>> 0
    );
  }
  return ((bytes[offset]! << 24) | (bytes[offset + 1]! << 16) | (bytes[offset + 2]! << 8) | bytes[offset + 3]!) >>> 0;
}

function writeU32le(bytes: Uint8Array, offset: number, value: number): void {
  bytes[offset] = value & 0xff;
  bytes[offset + 1] = (value >>> 8) & 0xff;
  bytes[offset + 2] = (value >>> 16) & 0xff;
  bytes[offset + 3] = (value >>> 24) & 0xff;
}

/** Read the EXIF Orientation tag (1-8) from a TIFF header inside EXIF data. */
export function readTiffOrientation(bytes: Uint8Array, start = 0): number | null {
  if (bytes.length - start < 8) return null;
  const little = startsWith(bytes, [0x49, 0x49], start);
  const big = startsWith(bytes, [0x4d, 0x4d], start);
  if (!little && !big) return null;
  if (readU16(bytes, start + 2, little) !== 42) return null;
  const ifdOffset = readU32(bytes, start + 4, little);
  const ifd = start + ifdOffset;
  if (ifd + 2 > bytes.length) return null;
  const count = readU16(bytes, ifd, little);
  for (let index = 0; index < count; index += 1) {
    const entry = ifd + 2 + index * 12;
    if (entry + 12 > bytes.length) return null;
    if (readU16(bytes, entry, little) !== 0x0112) continue;
    const type = readU16(bytes, entry + 2, little);
    const components = readU32(bytes, entry + 4, little);
    if (type !== 3 || components < 1) return null;
    const value = readU16(bytes, entry + 8, little);
    return value >= 1 && value <= 8 ? value : null;
  }
  return null;
}

/** Minimal big-endian TIFF containing only Orientation (tag 0x0112). */
export function minimalOrientationTiff(orientation: number): Uint8Array {
  const tiff = new Uint8Array(26);
  tiff.set([0x4d, 0x4d, 0x00, 0x2a, 0x00, 0x00, 0x00, 0x08]);
  tiff[8] = 0x00;
  tiff[9] = 0x01;
  tiff.set([0x01, 0x12, 0x00, 0x03, 0x00, 0x00, 0x00, 0x01, 0x00, orientation, 0x00, 0x00], 10);
  return tiff;
}

function minimalJpegExifSegment(orientation: number): Uint8Array {
  const tiff = minimalOrientationTiff(orientation);
  const payloadLength = 6 + tiff.length;
  const segment = new Uint8Array(2 + 2 + payloadLength);
  segment.set([0xff, 0xe1, ((payloadLength + 2) >> 8) & 0xff, (payloadLength + 2) & 0xff]);
  segment.set([0x45, 0x78, 0x69, 0x66, 0x00, 0x00], 4);
  segment.set(tiff, 10);
  return segment;
}

function concatParts(parts: Uint8Array[], total: number): Uint8Array {
  const output = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    output.set(part, offset);
    offset += part.length;
  }
  return output;
}

export function stripJpegMetadata(input: Uint8Array): Uint8Array {
  if (input.length < 4 || input[0] !== 0xff || input[1] !== 0xd8) {
    throw new Error('Not a JPEG image.');
  }
  const leading: Uint8Array[] = [];
  const kept: Uint8Array[] = [];
  let orientation: number | null = null;
  let tail: Uint8Array | null = null;
  let position = 2;
  while (position < input.length) {
    const markerStart = position;
    if (input[position] !== 0xff) throw new Error('Invalid JPEG marker structure.');
    while (position < input.length && input[position] === 0xff) position += 1;
    if (position >= input.length) break;
    const marker = input[position++]!;
    if (marker === 0xda || marker === 0xd9) {
      tail = input.slice(markerStart);
      break;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      kept.push(input.slice(markerStart, position));
      continue;
    }
    if (position + 2 > input.length) throw new Error('Truncated JPEG segment.');
    const length = (input[position]! << 8) | input[position + 1]!;
    if (length < 2 || position + length > input.length) throw new Error('Invalid JPEG segment length.');
    const payload = input.slice(position + 2, position + length);
    const segment = input.slice(markerStart, position + length);
    let keep = true;
    if (marker === 0xe1) {
      if (startsWithAscii(payload, 'Exif\0\0')) {
        orientation = readTiffOrientation(payload, 6) ?? orientation;
      }
      keep = false;
    } else if (marker === 0xe2) {
      keep = startsWithAscii(payload, 'ICC_PROFILE\0');
    } else if (marker === 0xe0 || marker === 0xee) {
      keep = true;
    } else if ((marker >= 0xe3 && marker <= 0xef) || marker === 0xfe) {
      keep = false;
    }
    if (keep) {
      if (marker === 0xe0) leading.push(segment);
      else kept.push(segment);
    }
    position += length;
  }
  if (!tail) throw new Error('JPEG scan data is missing.');
  const parts: Uint8Array[] = [new Uint8Array([0xff, 0xd8])];
  parts.push(...leading);
  if (orientation && orientation !== 1) parts.push(minimalJpegExifSegment(orientation));
  parts.push(...kept, tail);
  return concatParts(
    parts,
    parts.reduce((sum, part) => sum + part.length, 0),
  );
}

const PNG_METADATA_CHUNKS = new Set(['tEXt', 'zTXt', 'iTXt', 'tIME', 'eXIf']);

export function stripPngMetadata(input: Uint8Array): Uint8Array {
  if (input.length < 8 || !startsWith(input, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    throw new Error('Not a PNG image.');
  }
  const kept: Uint8Array[] = [input.slice(0, 8)];
  let position = 8;
  while (position + 12 <= input.length) {
    const length = readU32(input, position, false);
    const chunkEnd = position + 12 + length;
    if (chunkEnd > input.length) throw new Error('Truncated PNG chunk.');
    const type = String.fromCharCode(input[position + 4]!, input[position + 5]!, input[position + 6]!, input[position + 7]!);
    if (!PNG_METADATA_CHUNKS.has(type)) kept.push(input.slice(position, chunkEnd));
    position = chunkEnd;
  }
  return concatParts(
    kept,
    kept.reduce((sum, part) => sum + part.length, 0),
  );
}

function webpChunk(fourcc: string, data: Uint8Array): Uint8Array {
  const padding = data.length % 2 === 1 ? 1 : 0;
  const chunk = new Uint8Array(8 + data.length + padding);
  chunk.set(Array.from(fourcc, (char) => char.charCodeAt(0)), 0);
  writeU32le(chunk, 4, data.length);
  chunk.set(data, 8);
  return chunk;
}

export function stripWebpMetadata(input: Uint8Array): Uint8Array {
  if (input.length < 12 || !startsWithAscii(input, 'RIFF', 0) || !startsWithAscii(input, 'WEBP', 8)) {
    throw new Error('Not a WebP image.');
  }
  const kept: Uint8Array[] = [];
  let orientation: number | null = null;
  let position = 12;
  while (position + 8 <= input.length) {
    const fourcc = String.fromCharCode(input[position]!, input[position + 1]!, input[position + 2]!, input[position + 3]!);
    const size = readU32(input, position + 4, true);
    const dataEnd = position + 8 + size;
    if (dataEnd > input.length) throw new Error('Truncated WebP chunk.');
    const data = input.slice(position + 8, dataEnd);
    if (fourcc === 'EXIF') {
      orientation = readTiffOrientation(data, 0) ?? orientation;
    } else if (fourcc !== 'XMP ') {
      kept.push(input.slice(position, Math.min(input.length, dataEnd + (size % 2))));
    }
    position = dataEnd + (size % 2);
  }
  if (orientation && orientation !== 1) {
    kept.push(webpChunk('EXIF', minimalOrientationTiff(orientation)));
  }
  const body = concatParts(
    kept,
    kept.reduce((sum, part) => sum + part.length, 0),
  );
  const output = new Uint8Array(12 + body.length);
  output.set(Array.from('RIFF', (char) => char.charCodeAt(0)), 0);
  writeU32le(output, 4, 4 + body.length);
  output.set(Array.from('WEBP', (char) => char.charCodeAt(0)), 8);
  output.set(body, 12);
  return output;
}

export function detectImageFormat(bytes: Uint8Array): StrippableImageFormat | null {
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xd8) return 'jpeg';
  if (bytes.length >= 8 && startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'png';
  if (bytes.length >= 12 && startsWithAscii(bytes, 'RIFF', 0) && startsWithAscii(bytes, 'WEBP', 8)) return 'webp';
  return null;
}

export function stripImageBytes(input: Uint8Array): StrippedImageBytes {
  const format = detectImageFormat(input);
  if (!format) throw new Error('Only JPG, PNG and WebP images can be stripped losslessly.');
  if (format === 'jpeg') return { format, bytes: stripJpegMetadata(input) };
  if (format === 'png') return { format, bytes: stripPngMetadata(input) };
  return { format, bytes: stripWebpMetadata(input) };
}
