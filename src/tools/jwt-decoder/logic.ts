/** Local JWT decoding and optional signature verification. */

export interface JwtParts {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  signedPart: string;
}

export interface JwtClaim {
  name: string;
  raw: unknown;
  readable: string;
  status?: string;
}

export type JwtResult = { ok: true; value: JwtParts; claims: JwtClaim[] } | { ok: false; error: string };

export function base64UrlDecode(value: string): { ok: true; text: string } | { ok: false; error: string } {
  if (!/^[A-Za-z0-9_-]*$/.test(value)) return { ok: false, error: 'Invalid base64url characters.' };
  const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (value.length % 4)) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return { ok: true, text: new TextDecoder('utf-8', { fatal: true }).decode(bytes) };
  } catch {
    return { ok: false, error: 'That part is not valid base64url UTF-8.' };
  }
}

export function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function parsePart(
  value: string,
  label: string,
): { ok: true; value: Record<string, unknown> } | { ok: false; error: string } {
  const decoded = base64UrlDecode(value);
  if (!decoded.ok) return { ok: false, error: `${label}: ${decoded.error}` };
  try {
    const parsed: unknown = JSON.parse(decoded.text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: `${label} must be a JSON object.` };
    }
    return { ok: true, value: parsed as Record<string, unknown> };
  } catch {
    return { ok: false, error: `${label} is not valid JSON.` };
  }
}

function timeClaim(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

export function decodeJwt(token: string, now = Date.now()): JwtResult {
  const trimmed = token.trim();
  if (!trimmed) return { ok: false, error: 'Paste a JWT first.' };
  const parts = trimmed.split('.');
  if (parts.length !== 3) return { ok: false, error: 'A JWT must have exactly three dot-separated parts.' };
  const [headerPart, payloadPart, signature = ''] = parts;
  const header = parsePart(headerPart ?? '', 'Header');
  if (!header.ok) return header;
  const payload = parsePart(payloadPart ?? '', 'Payload');
  if (!payload.ok) return payload;

  const nowSeconds = Math.floor(now / 1000);
  const claims: JwtClaim[] = [];
  const exp = timeClaim(payload.value.exp);
  const nbf = timeClaim(payload.value.nbf);
  const iat = timeClaim(payload.value.iat);
  if (exp !== null) {
    claims.push({
      name: 'exp',
      raw: exp,
      readable: new Date(exp * 1000).toUTCString(),
      status: exp < nowSeconds ? 'expired' : 'valid',
    });
  }
  if (nbf !== null) {
    claims.push({
      name: 'nbf',
      raw: nbf,
      readable: new Date(nbf * 1000).toUTCString(),
      status: nbf > nowSeconds ? 'not yet valid' : 'valid',
    });
  }
  if (iat !== null) {
    claims.push({ name: 'iat', raw: iat, readable: new Date(iat * 1000).toUTCString(), status: 'issued' });
  }
  for (const name of ['iss', 'sub', 'aud', 'jti', 'scope']) {
    if (name in payload.value) {
      const value = payload.value[name];
      claims.push({ name, raw: value, readable: typeof value === 'string' ? value : JSON.stringify(value) });
    }
  }
  if (header.value.alg === 'none') {
    claims.push({ name: 'alg', raw: 'none', readable: 'Unsigned token (alg=none)', status: 'warning' });
  }

  return {
    ok: true,
    value: {
      header: header.value,
      payload: payload.value,
      signature,
      signedPart: `${headerPart}.${payloadPart}`,
    },
    claims,
  };
}

export async function verifyHmac(
  jwt: Extract<JwtResult, { ok: true }>['value'],
  secret: string,
  algorithm: 'SHA-256' | 'SHA-384' | 'SHA-512' = 'SHA-256',
): Promise<{ ok: boolean; message: string }> {
  if (!secret) return { ok: false, message: 'Enter the HMAC secret.' };
  try {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: algorithm },
      false,
      ['sign'],
    );
    const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(jwt.signedPart));
    const expected = base64UrlEncode(new Uint8Array(signature));
    return expected === jwt.signature
      ? { ok: true, message: 'Signature is valid for the supplied secret.' }
      : { ok: false, message: 'Signature does not match the supplied secret.' };
  } catch {
    return { ok: false, message: 'Signature verification failed in this browser.' };
  }
}

export async function verifyRs256(
  jwt: Extract<JwtResult, { ok: true }>['value'],
  publicKeyPem: string,
): Promise<{ ok: boolean; message: string }> {
  if (!publicKeyPem.includes('BEGIN PUBLIC KEY')) return { ok: false, message: 'Paste a PEM public key.' };
  try {
    const pem = publicKeyPem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
    const binary = atob(pem);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    const key = await crypto.subtle.importKey('spki', bytes, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, [
      'verify',
    ]);
    const signature = Uint8Array.from(atob(jwt.signature.replace(/-/g, '+').replace(/_/g, '/')), (char) =>
      char.charCodeAt(0),
    );
    const valid = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5',
      key,
      signature,
      new TextEncoder().encode(jwt.signedPart),
    );
    return { ok: valid, message: valid ? 'RS256 signature is valid.' : 'RS256 signature is not valid.' };
  } catch {
    return { ok: false, message: 'Could not verify with that public key.' };
  }
}
