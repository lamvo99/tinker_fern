/** QR payload construction and safe SVG generation. */
import QRCode from 'qrcode';
import { contrastRatio, normalizeHex } from '../../lib/color';

export type QrMode = 'url' | 'text' | 'wifi';
export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';
export type QrEc = 'L' | 'M' | 'Q' | 'H';

export interface WifiFields {
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
}

export interface QrMatrix {
  size: number;
  data: Uint8Array;
}

export type QrResult<T> = { ok: true; value: T } | { ok: false; error: string };

export function escapeWifiValue(value: string): string {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

export function buildWifiPayload(fields: WifiFields): QrResult<string> {
  const ssid = fields.ssid.trim();
  if (!ssid) return { ok: false, error: 'Enter the Wi-Fi network name (SSID).' };
  if (fields.security !== 'nopass' && !fields.password) {
    return { ok: false, error: 'Enter the Wi-Fi password, or choose the open network option.' };
  }
  const type = fields.security;
  const parts = [`T:${type}`, `S:${escapeWifiValue(ssid)}`];
  if (type !== 'nopass') parts.push(`P:${escapeWifiValue(fields.password)}`);
  if (fields.hidden) parts.push('H:true');
  return { ok: true, value: `WIFI:${parts.join(';')};;` };
}

export function validateUrl(value: string): QrResult<string> {
  const trimmed = value.trim();
  if (!trimmed) return { ok: false, error: 'Enter a URL.' };
  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return { ok: false, error: 'Use an http:// or https:// URL.' };
    }
    if (!url.hostname) return { ok: false, error: 'The URL is missing a hostname.' };
    return { ok: true, value: trimmed };
  } catch {
    return { ok: false, error: 'That is not a valid URL. Include the scheme, e.g. https://example.com.' };
  }
}

export function buildQrPayload(
  mode: QrMode,
  input: { url?: string; text?: string; wifi?: WifiFields },
): QrResult<string> {
  if (mode === 'url') return validateUrl(input.url ?? '');
  if (mode === 'wifi')
    return buildWifiPayload(input.wifi ?? { ssid: '', password: '', security: 'WPA', hidden: false });
  const text = (input.text ?? '').trim();
  if (!text) return { ok: false, error: 'Enter the text to encode.' };
  if (text.length > 2000)
    return { ok: false, error: 'Text is too long for a reliable QR code. Keep it under 2,000 characters.' };
  return { ok: true, value: text };
}

export function generateMatrix(payload: string, ec: QrEc = 'M'): QrResult<QrMatrix> {
  if (!payload) return { ok: false, error: 'Nothing to encode.' };
  try {
    const qr = QRCode.create(payload, { errorCorrectionLevel: ec });
    return { ok: true, value: { size: qr.modules.size, data: qr.modules.data } };
  } catch {
    return {
      ok: false,
      error: 'The payload is too long for this error-correction level. Shorten the text or lower error correction.',
    };
  }
}

export function checkContrast(foreground: string, background: string): { ok: boolean; ratio: number } {
  const fg = normalizeHex(foreground);
  const bg = normalizeHex(background);
  if (!fg || !bg) return { ok: false, ratio: 0 };
  const ratio = contrastRatio(fg, bg);
  return { ok: ratio >= 4.5, ratio };
}

/** Builds a static SVG string using numeric module coordinates only. */
export function buildQrSvg(matrix: QrMatrix, foreground: string, background: string, margin = 4): string {
  const fg = normalizeHex(foreground) ?? '#111827';
  const bg = normalizeHex(background) ?? '#FFFFFF';
  const total = matrix.size + margin * 2;
  const segments: string[] = [];

  for (let row = 0; row < matrix.size; row += 1) {
    for (let column = 0; column < matrix.size; column += 1) {
      if (matrix.data[row * matrix.size + column]) {
        segments.push(`M${column + margin} ${row + margin}h1v1h-1z`);
      }
    }
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${total * 8}" height="${total * 8}" shape-rendering="crispEdges" role="img">`,
    `<rect width="${total}" height="${total}" fill="${bg}"/>`,
    `<path fill="${fg}" d="${segments.join('')}"/>`,
    '</svg>',
  ].join('');
}
