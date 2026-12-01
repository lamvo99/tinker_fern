/** Strict UTF-8 Base64 encoding and decoding. */

export type Base64Mode = 'encode' | 'decode';

export interface Base64Error {
  error: string;
}

export const BASE64_LIMIT_BYTES = 1024 * 1024;
const BASE64_PATTERN = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

export function bytesToBase64(bytes: Uint8Array): string {
  let result = '';
  const chunkSize = 0x6000; // divisible by 3 so Base64 padding never occurs mid-stream
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    const chunk = bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length));
    let binary = '';
    for (let index = 0; index < chunk.length; index += 1) {
      binary += String.fromCharCode(chunk[index] ?? 0);
    }
    result += btoa(binary);
  }
  return result;
}

export function base64ToBytes(base64: string): Uint8Array {
  if (!BASE64_PATTERN.test(base64)) throw new Error('invalid base64');
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

export function encodeBase64(text: string): string {
  return bytesToBase64(new TextEncoder().encode(text));
}

export function decodeBase64(input: string): { ok: true; text: string } | { ok: false; error: string } {
  const value = input.trim();
  if (!value) return { ok: false, error: 'Enter Base64 text to decode.' };
  if (value.length > BASE64_LIMIT_BYTES) return { ok: false, error: 'Input exceeds the 1 MiB limit.' };
  if (value.length % 4 !== 0) {
    return {
      ok: false,
      error: 'Invalid Base64 length. Standard Base64 must be a multiple of 4 characters, including padding.',
    };
  }
  if (!BASE64_PATTERN.test(value)) {
    return {
      ok: false,
      error:
        'Invalid Base64. Use the standard +/ alphabet with correct = padding. URL-safe and malformed input are rejected.',
    };
  }
  let bytes: Uint8Array;
  try {
    bytes = base64ToBytes(value);
  } catch {
    return { ok: false, error: 'Invalid Base64 padding or characters.' };
  }
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return { ok: true, text };
  } catch {
    return { ok: false, error: 'Decoded bytes are not valid UTF-8 text. Binary decoding is not supported.' };
  }
}

export function encodeWithLimit(text: string): { ok: true; text: string } | { ok: false; error: string } {
  if (new TextEncoder().encode(text).length > BASE64_LIMIT_BYTES) {
    return { ok: false, error: 'Input exceeds the 1 MiB limit.' };
  }
  return { ok: true, text: encodeBase64(text) };
}
