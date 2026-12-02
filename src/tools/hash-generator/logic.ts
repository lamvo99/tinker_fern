/** Text/file hashing with Web Crypto and a small MD5 implementation. */
import SparkMD5 from 'spark-md5';

export type HashAlgorithm = 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512' | 'MD5';

export interface HashResult {
  hex: string;
  algorithm: HashAlgorithm;
  hmac: boolean;
}

const SHA_ALGORITHMS: HashAlgorithm[] = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];

export function isCryptoHashAvailable(): boolean {
  return typeof crypto !== 'undefined' && Boolean(crypto.subtle);
}

export async function hashBuffer(
  data: ArrayBuffer,
  algorithm: HashAlgorithm,
): Promise<{ ok: true; value: string } | { ok: false; error: string }> {
  if (algorithm === 'MD5') {
    return { ok: true, value: SparkMD5.ArrayBuffer.hash(data) };
  }
  if (!isCryptoHashAvailable()) return { ok: false, error: 'Web Crypto is unavailable in this browser.' };
  try {
    const digest = await crypto.subtle.digest(algorithm, data);
    return { ok: true, value: [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('') };
  } catch {
    return { ok: false, error: 'Hashing failed in this browser.' };
  }
}

export async function hashText(
  text: string,
  algorithm: HashAlgorithm,
): Promise<{ ok: true; value: string } | { ok: false; error: string }> {
  return hashBuffer(new TextEncoder().encode(text).buffer, algorithm);
}

export async function hmacText(
  text: string,
  key: string,
  algorithm: Exclude<HashAlgorithm, 'MD5'>,
): Promise<{ ok: true; value: string } | { ok: false; error: string }> {
  if (!isCryptoHashAvailable()) return { ok: false, error: 'Web Crypto is unavailable in this browser.' };
  if (!key) return { ok: false, error: 'Enter an HMAC key.' };
  try {
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(key),
      { name: 'HMAC', hash: algorithm },
      false,
      ['sign'],
    );
    const signature = await crypto.subtle.sign('HMAC', cryptoKey, new TextEncoder().encode(text));
    return {
      ok: true,
      value: [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, '0')).join(''),
    };
  } catch {
    return { ok: false, error: 'HMAC could not be computed.' };
  }
}

export function compareHashes(expected: string, actual: string): boolean {
  return expected.trim().toLowerCase() === actual.trim().toLowerCase();
}

export const MD5_SECURITY_NOTE =
  'MD5 is not collision-resistant and must not be used for passwords, signatures or security decisions. It is offered only for legacy checksums.';

export const SHA_OPTIONS = SHA_ALGORITHMS;
