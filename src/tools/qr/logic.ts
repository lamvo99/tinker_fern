/** QR payload construction and safe SVG generation. */
import QRCode from 'qrcode';
import { contrastRatio, normalizeHex } from '../../lib/color';

export type QrMode = 'url' | 'text' | 'wifi' | 'vcard' | 'email' | 'sms' | 'whatsapp';
export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';
export type QrEc = 'L' | 'M' | 'Q' | 'H';

export interface WifiFields {
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
}

export interface VCardFields {
  name: string;
  phone: string;
  email: string;
  organization: string;
}

export interface EmailFields {
  to: string;
  subject: string;
  body: string;
}

export interface SmsFields {
  phone: string;
  message: string;
}

export interface WhatsAppFields {
  phone: string;
  message: string;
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

function escapeVCard(value: string): string {
  return value
    .replace(/([\\;,])/g, '\\$1')
    .replace(/\r?\n/g, '\\n')
    .trim();
}

export function buildVCardPayload(fields: VCardFields): QrResult<string> {
  const name = escapeVCard(fields.name);
  if (!name) return { ok: false, error: 'Enter a name for the contact card.' };
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${name}`, `N:${name};;;;`];
  const phone = fields.phone.trim();
  const email = fields.email.trim();
  const organization = escapeVCard(fields.organization);
  if (phone) lines.push(`TEL;TYPE=CELL:${escapeVCard(phone)}`);
  if (email) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return { ok: false, error: 'Enter a valid contact email address.' };
    }
    lines.push(`EMAIL:${escapeVCard(email)}`);
  }
  if (organization) lines.push(`ORG:${organization}`);
  lines.push('END:VCARD');
  return { ok: true, value: lines.join('\n') };
}

export function buildEmailPayload(fields: EmailFields): QrResult<string> {
  const to = fields.to.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) {
    return { ok: false, error: 'Enter a valid recipient email address.' };
  }
  const params: string[] = [];
  if (fields.subject.trim()) params.push(`subject=${encodeURIComponent(fields.subject.trim())}`);
  if (fields.body.trim()) params.push(`body=${encodeURIComponent(fields.body.trim())}`);
  return { ok: true, value: `mailto:${to}${params.length ? `?${params.join('&')}` : ''}` };
}

export function buildSmsPayload(fields: SmsFields): QrResult<string> {
  const phone = fields.phone.trim();
  if (!/^\+?[0-9][0-9 ()-]{4,}$/.test(phone)) {
    return { ok: false, error: 'Enter a valid phone number for the SMS.' };
  }
  return { ok: true, value: `SMSTO:${phone}:${fields.message.replace(/\r?\n/g, ' ').trim()}` };
}

export function buildWhatsAppPayload(fields: WhatsAppFields): QrResult<string> {
  const digits = fields.phone.replace(/\D/g, '');
  if (digits.length < 6 || digits.length > 15) {
    return { ok: false, error: 'Enter a phone number with 6–15 digits, including the country code.' };
  }
  const message = fields.message.trim();
  return {
    ok: true,
    value: `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`,
  };
}

export function buildQrPayload(
  mode: QrMode,
  input: {
    url?: string;
    text?: string;
    wifi?: WifiFields;
    vcard?: VCardFields;
    email?: EmailFields;
    sms?: SmsFields;
    whatsapp?: WhatsAppFields;
  },
): QrResult<string> {
  if (mode === 'url') return validateUrl(input.url ?? '');
  if (mode === 'wifi')
    return buildWifiPayload(input.wifi ?? { ssid: '', password: '', security: 'WPA', hidden: false });
  if (mode === 'vcard' || mode === 'email' || mode === 'sms' || mode === 'whatsapp') {
    const result =
      mode === 'vcard'
        ? buildVCardPayload(input.vcard ?? { name: '', phone: '', email: '', organization: '' })
        : mode === 'email'
          ? buildEmailPayload(input.email ?? { to: '', subject: '', body: '' })
          : mode === 'sms'
            ? buildSmsPayload(input.sms ?? { phone: '', message: '' })
            : buildWhatsAppPayload(input.whatsapp ?? { phone: '', message: '' });
    if (!result.ok) return result;
    if (result.value.length > 2000) {
      return { ok: false, error: 'This payload is too long for a reliable QR code. Keep it under 2,000 characters.' };
    }
    return result;
  }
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
