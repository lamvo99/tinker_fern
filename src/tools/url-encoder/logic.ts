/** URL encoding, decoding and query analysis. */

export type UrlMode = 'component' | 'full' | 'form';

export function encodeUrl(value: string, mode: UrlMode): string {
  if (mode === 'full') return encodeURI(value);
  if (mode === 'form') return encodeURIComponent(value).replace(/%20/g, '+');
  return encodeURIComponent(value);
}

export function decodeUrl(value: string, mode: UrlMode): { ok: true; text: string } | { ok: false; error: string } {
  const input = mode === 'form' ? value.replace(/\+/g, ' ') : value;
  try {
    return { ok: true, text: decodeURIComponent(input) };
  } catch {
    return { ok: false, error: 'Malformed percent-encoding. Check for incomplete sequences such as %E0%A4%A.' };
  }
}

export interface UrlPart {
  key: string;
  value: string;
}

export interface ParsedUrl {
  href: string;
  protocol: string;
  host: string;
  pathname: string;
  hash: string;
  params: UrlPart[];
}

export function analyzeUrl(value: string): { ok: true; value: ParsedUrl } | { ok: false; error: string } {
  try {
    const url = new URL(value);
    return {
      ok: true,
      value: {
        href: url.href,
        protocol: url.protocol,
        host: url.host,
        pathname: url.pathname,
        hash: url.hash,
        params: [...url.searchParams.entries()].map(([key, val]) => ({ key, value: val })),
      },
    };
  } catch {
    return { ok: false, error: 'Enter a complete URL including https://.' };
  }
}

export function buildUrl(base: string, params: UrlPart[]): string {
  const url = new URL(base);
  url.search = '';
  for (const { key, value } of params) {
    if (key) url.searchParams.append(key, value);
  }
  return url.href;
}
