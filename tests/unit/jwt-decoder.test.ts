import { describe, expect, it } from 'vitest';
import { decodeJwt, verifyHmac } from '../../src/tools/jwt-decoder/logic';

const TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

describe('jwt decoder', () => {
  it('decodes header and payload', () => {
    const result = decodeJwt(TOKEN);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.header.alg).toBe('HS256');
    expect(result.value.payload.sub).toBe('1234567890');
    expect(result.value.payload.name).toBe('John Doe');
    expect(result.value.payload.iat).toBe(1516239022);
  });

  it('verifies the jwt.io HS256 signature with the documented secret', async () => {
    const result = decodeJwt(TOKEN);
    if (!result.ok) throw new Error(result.error);
    const verified = await verifyHmac(result.value, 'your-256-bit-secret');
    expect(verified.ok).toBe(true);
  });

  it('rejects a wrong secret', async () => {
    const result = decodeJwt(TOKEN);
    if (!result.ok) throw new Error(result.error);
    const verified = await verifyHmac(result.value, 'wrong-secret');
    expect(verified.ok).toBe(false);
  });

  it('rejects tokens without three parts', () => {
    expect(decodeJwt('abc.def').ok).toBe(false);
    expect(decodeJwt('').ok).toBe(false);
  });

  it('rejects invalid base64url', () => {
    expect(decodeJwt('a!.b!.c').ok).toBe(false);
  });

  it('flags an alg none token', () => {
    const header = btoa(JSON.stringify({ alg: 'none' })).replace(/=+$/, '');
    const payload = btoa(JSON.stringify({ sub: 'x' })).replace(/=+$/, '');
    const result = decodeJwt(`${header}.${payload}.`);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.claims.some((claim) => claim.status === 'warning')).toBe(true);
  });
});
