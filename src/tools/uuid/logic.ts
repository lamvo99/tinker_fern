/** RFC 9562 version 4 UUID generation with Web Crypto. */

export const UUID_V4_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
export const UUID_V7_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
export const UUID_MIN = 1;
export const UUID_MAX = 100;

export type UuidVersion = 4 | 7;

export type ByteFiller = (bytes: Uint8Array) => void;

export function uuidFromBytes(bytes: Uint8Array): string {
  if (bytes.length !== 16) throw new Error('UUID requires exactly 16 bytes.');
  const copy = new Uint8Array(bytes);
  copy[6] = ((copy[6] ?? 0) & 0x0f) | 0x40;
  copy[8] = ((copy[8] ?? 0) & 0x3f) | 0x80;
  const hex = Array.from(copy, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20, 32)].join('-');
}

export function generateUuidV4(fillBytes?: ByteFiller): string {
  if (!fillBytes && typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  if (!fillBytes && (typeof crypto === 'undefined' || typeof crypto.getRandomValues !== 'function')) {
    throw new Error('Cryptographic randomness is unavailable.');
  }
  const bytes = new Uint8Array(16);
  if (fillBytes) fillBytes(bytes);
  else crypto.getRandomValues(bytes);
  return uuidFromBytes(bytes);
}

/** RFC 9562 version 7: 48-bit Unix milliseconds followed by random data. */
export function uuidV7FromBytes(bytes: Uint8Array, timestampMs: number): string {
  if (bytes.length !== 16) throw new Error('UUID requires exactly 16 bytes.');
  const copy = new Uint8Array(bytes);
  const timestamp = BigInt(Math.max(0, Math.floor(timestampMs)));
  for (let index = 5; index >= 0; index -= 1) {
    copy[index] = Number(timestamp >> BigInt((5 - index) * 8)) & 0xff;
  }
  copy[6] = ((copy[6] ?? 0) & 0x0f) | 0x70;
  copy[8] = ((copy[8] ?? 0) & 0x3f) | 0x80;
  const hex = Array.from(copy, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20, 32)].join('-');
}

export function generateUuidV7(now = Date.now(), fillBytes?: ByteFiller): string {
  if (!fillBytes && (typeof crypto === 'undefined' || typeof crypto.getRandomValues !== 'function')) {
    throw new Error('Cryptographic randomness is unavailable.');
  }
  const bytes = new Uint8Array(16);
  if (fillBytes) fillBytes(bytes);
  else crypto.getRandomValues(bytes);
  return uuidV7FromBytes(bytes, now);
}

export function parseCount(raw: string | number): { ok: true; count: number } | { ok: false; error: string } {
  const value = typeof raw === 'number' ? raw : Number(raw.trim());
  if (!Number.isFinite(value) || !Number.isInteger(value))
    return { ok: false, error: 'Enter a whole number of UUIDs.' };
  if (value < UUID_MIN) return { ok: false, error: `Generate at least ${UUID_MIN} UUID.` };
  if (value > UUID_MAX) return { ok: false, error: `The maximum is ${UUID_MAX} UUIDs per batch.` };
  return { ok: true, count: value };
}

export function generateUuids(count: number, generator: () => string = () => generateUuidV4()): string[] {
  const parsed = parseCount(count);
  if (!parsed.ok) throw new Error(parsed.error);
  return Array.from({ length: parsed.count }, () => generator());
}
