import { describe, expect, it } from 'vitest';
import {
  buildEmailPayload,
  buildQrPayload,
  buildQrSvg,
  buildSmsPayload,
  buildVCardPayload,
  buildWhatsAppPayload,
  buildWifiPayload,
  checkContrast,
  escapeWifiValue,
  generateMatrix,
  validateUrl,
} from '../../src/tools/qr/logic';

describe('qr generator', () => {
  it('escapes every reserved Wi-Fi character', () => {
    expect(escapeWifiValue('a\\b;c,d:e"f')).toBe('a\\\\b\\;c\\,d\\:e\\"f');
  });

  it('builds a WPA Wi-Fi payload with escaped fields', () => {
    const result = buildWifiPayload({ ssid: 'Café;Guest', password: 'p:a,s"s', security: 'WPA', hidden: true });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toBe('WIFI:T:WPA;S:Café\\;Guest;P:p\\:a\\,s\\"s;H:true;;');
    }
  });

  it('omits the password for open networks', () => {
    const result = buildWifiPayload({ ssid: 'Open', password: '', security: 'nopass', hidden: false });
    expect(result).toEqual({ ok: true, value: 'WIFI:T:nopass;S:Open;;' });
  });

  it('validates Wi-Fi fields', () => {
    expect(buildWifiPayload({ ssid: '', password: 'x', security: 'WPA', hidden: false }).ok).toBe(false);
    expect(buildWifiPayload({ ssid: 'x', password: '', security: 'WPA', hidden: false }).ok).toBe(false);
  });

  it('validates URLs and rejects non-http schemes', () => {
    expect(validateUrl('https://example.com/a?b=1').ok).toBe(true);
    expect(validateUrl('http://example.com').ok).toBe(true);
    expect(validateUrl('example.com').ok).toBe(false);
    expect(validateUrl('javascript:alert(1)').ok).toBe(false);
    expect(validateUrl('mailto:a@b.c').ok).toBe(false);
    expect(validateUrl('').ok).toBe(false);
  });

  it('builds payloads per mode', () => {
    expect(buildQrPayload('url', { url: 'https://example.com' })).toEqual({ ok: true, value: 'https://example.com' });
    expect(buildQrPayload('text', { text: 'hello' })).toEqual({ ok: true, value: 'hello' });
    expect(buildQrPayload('text', { text: '   ' }).ok).toBe(false);
    expect(buildQrPayload('text', { text: 'a'.repeat(2001) }).ok).toBe(false);
  });

  it('generates a square matrix for a payload', () => {
    const result = generateMatrix('https://example.com', 'M');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.size).toBeGreaterThan(20);
      expect(result.value.data.length).toBe(result.value.size * result.value.size);
    }
  });

  it('reports capacity errors instead of producing an unscannable code', () => {
    const result = generateMatrix('x'.repeat(5000), 'H');
    expect(result.ok).toBe(false);
  });

  it('generates static SVG with no scripts or event attributes', () => {
    const matrix = generateMatrix('hello', 'M');
    expect(matrix.ok).toBe(true);
    if (matrix.ok) {
      const svg = buildQrSvg(matrix.value, '#111827', '#FFFFFF');
      expect(svg.startsWith('<svg')).toBe(true);
      expect(svg).toContain('<path');
      expect(svg).not.toMatch(/<script/i);
      expect(svg).not.toMatch(/onload=/i);
      expect(svg).not.toMatch(/javascript:/i);
      expect(svg).toContain('shape-rendering="crispEdges"');
    }
  });

  it('checks contrast before generation', () => {
    expect(checkContrast('#000000', '#FFFFFF').ratio).toBeCloseTo(21, 5);
    expect(checkContrast('#777777', '#888888').ok).toBe(false);
    expect(checkContrast('not-a-color', '#fff').ok).toBe(false);
  });

  it('builds contact, email, SMS and WhatsApp payloads', () => {
    const vcard = buildVCardPayload({
      name: 'An Nguyen',
      phone: '+84 912',
      email: 'an@example.com',
      organization: 'TinkerFern',
    });
    expect(vcard.ok).toBe(true);
    if (vcard.ok) {
      expect(vcard.value).toContain('BEGIN:VCARD');
      expect(vcard.value).toContain('FN:An Nguyen');
      expect(vcard.value).toContain('EMAIL:an@example.com');
      expect(vcard.value).toContain('ORG:TinkerFern');
    }
    expect(buildVCardPayload({ name: '', phone: '', email: '', organization: '' }).ok).toBe(false);
    const email = buildEmailPayload({ to: 'a@b.co', subject: 'Hi there', body: 'Line 1' });
    expect(email).toEqual({ ok: true, value: 'mailto:a@b.co?subject=Hi%20there&body=Line%201' });
    expect(buildEmailPayload({ to: 'bad', subject: '', body: '' }).ok).toBe(false);
    const sms = buildSmsPayload({ phone: '+84 912', message: 'hello' });
    expect(sms).toEqual({ ok: true, value: 'SMSTO:+84 912:hello' });
    expect(buildSmsPayload({ phone: 'x', message: 'hello' }).ok).toBe(false);
    const wa = buildWhatsAppPayload({ phone: '+84 912 345 678', message: 'hi there' });
    expect(wa).toEqual({ ok: true, value: 'https://wa.me/84912345678?text=hi%20there' });
    expect(buildWhatsAppPayload({ phone: '123', message: 'x' }).ok).toBe(false);
    expect(buildQrPayload('whatsapp', { whatsapp: { phone: '+84912345678', message: '' } }).ok).toBe(true);
  });
});
