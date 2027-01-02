import { describe, expect, it } from 'vitest';
import {
  AHATROVE_HREFLANG,
  AHATROVE_LOCALE_ORDER,
  AHATROVE_POLICY_META,
  AHATROVE_POLICY_PATHS,
  AHATROVE_SECTION_COUNT,
  AHATROVE_SECTION_IDS,
  getAhatroveAlternates,
  getAhatroveCanonical,
  getAhatroveSections,
  getAhatroveUi,
} from '../../src/data/ahatrove-privacy';
import { EN_SECTIONS } from '../../src/data/ahatrove-privacy-en';

const INTERNAL_HREFS = new Set(['/privacy', '/contact', '/privacy/apps', '/']);
const ALLOWED_EXTERNAL_HOSTS = new Set([
  'policies.google.com',
  'privacy.microsoft.com',
  'www.tinkerfern.work',
  'tinkerfern.work',
]);

const stripTags = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

describe('AhaTrove privacy policy data', () => {
  it('defines matching final sections in all 10 site locales (covers 12 app locales)', () => {
    expect(AHATROVE_LOCALE_ORDER).toEqual(['en', 'vi', 'ko', 'ja', 'zh', 'de', 'pt', 'es', 'it', 'fr']);
    expect(AHATROVE_SECTION_COUNT).toBe(EN_SECTIONS.length);
    expect(AHATROVE_SECTION_COUNT).toBeGreaterThanOrEqual(15);
    expect(AHATROVE_SECTION_IDS).toEqual(EN_SECTIONS.map((section) => section.id));
    expect(new Set(AHATROVE_SECTION_IDS).size).toBe(EN_SECTIONS.length);

    for (const locale of AHATROVE_LOCALE_ORDER) {
      const sections = getAhatroveSections(locale);
      expect(
        sections.map((section) => section.id),
        locale,
      ).toEqual(AHATROVE_SECTION_IDS);
      const ui = getAhatroveUi(locale as never);
      expect(ui.title.length, `${locale} title`).toBeGreaterThan(3);
      expect(ui.h1.length, `${locale} h1`).toBeGreaterThan(3);
      expect(ui.description.length, `${locale} description`).toBeGreaterThanOrEqual(50);
      expect(ui.description.length, `${locale} description`).toBeLessThanOrEqual(160);
      const cjk = locale === 'ko' || locale === 'ja' || locale === 'zh';
      if (!cjk) expect(ui.description.length, locale).toBeGreaterThanOrEqual(110);
      expect(ui.notice, locale).toContain('<strong>');
      expect(ui.morePolicies, locale).toContain('/privacy/apps');
      expect(ui.morePolicies, locale).toContain('/privacy');
      expect(`${ui.title} | TinkerFern`.length, `${locale} browser title`).toBeLessThanOrEqual(60);

      for (const [index, section] of sections.entries()) {
        expect(section.heading.length, `${locale}/${section.id}`).toBeGreaterThan(3);
        expect(section.heading, `${locale}/${section.id}`).toMatch(new RegExp(`^${index + 1}\\.`));
        expect(section.html.length, `${locale}/${section.id}`).toBeGreaterThan(80);
        expect(section.html, `${locale}/${section.id}`).toMatch(/<(p|ul|ol|table|div)\b/);
      }
    }
  });

  it('contains no draft, placeholder or stale "no internet permission" claims', () => {
    const forbidden =
      /PLACEHOLDER|OWNER TO SUPPLY|OWNER CONFIRMATION|example\.com|your-monitored-inbox|DRAFT -|NOT READY FOR PUBLICATION|com\.example|ca-app-pub/i;
    for (const locale of AHATROVE_LOCALE_ORDER) {
      const text = getAhatroveSections(locale)
        .map((section) => `${section.heading} ${section.html}`)
        .join('\n');
      expect(text, locale).not.toMatch(forbidden);
      expect(text, `${locale}: TODO marker`).not.toMatch(/\bTODO\b/);
      expect(text, locale).not.toMatch(/<script\b|onclick=|onerror=/i);
      expect(text, `${locale}: stale 2.2.0`).not.toContain('2.2.0');
      expect(text, `${locale}: must not claim no internet permission`).not.toMatch(
        /no <code>INTERNET<\/code> permission|declares no <code>INTERNET<\/code>|không có quyền truy cập mạng|no network permission/i,
      );
    }
  });

  it('accurately describes AhaTrove 2.3.0 local-first behaviour, permissions and WebView policy', () => {
    expect(AHATROVE_POLICY_META.status ?? 'final').toBe('final');
    expect(AHATROVE_POLICY_META.policyVersion).toBe('1.1');
    expect(AHATROVE_POLICY_META.version).toBe('2.3.0');
    expect(AHATROVE_POLICY_META.appId).toBe('com.xingzhuang.aha_trove');
    expect(AHATROVE_POLICY_META.effectiveIso).toBe('2027-01-02');

    for (const locale of AHATROVE_LOCALE_ORDER) {
      const sections = getAhatroveSections(locale);
      const text = sections.map((section) => `${section.heading} ${section.html}`).join('\n');
      expect(text, locale).toContain(AHATROVE_POLICY_META.contactEmail);
      expect(text, locale).toContain('com.xingzhuang.aha_trove');
      expect(text, locale).toContain('2.3.0');
      expect(text, locale).toContain('AhaTrove');
      expect(text, locale).toContain('TinkerFern');
      expect(text, locale).toContain('XingZhuang');
      expect(text, locale).toContain('/privacy');
      expect(text, locale).toContain('mailto:');
    }

    const en = EN_SECTIONS.map((section) => `${section.heading} ${section.html}`).join('\n');
    for (const expected of [
      'INTERNET',
      'WebView',
      'www.tinkerfern.work',
      'Google Play',
      'Play Core',
      'Microsoft Store',
      'WebView2',
      'PBKDF2-HMAC-SHA256',
      'AES-256-GCM',
      'Text-to-Speech',
      'no advertising',
      'children',
      'delete',
      'Vercel',
    ]) {
      expect(en, `EN missing: ${expected}`).toContain(expected);
    }
  });

  it('marks accessible table regions and only uses known safe links', () => {
    for (const locale of AHATROVE_LOCALE_ORDER) {
      for (const section of getAhatroveSections(locale)) {
        for (const match of section.html.matchAll(/<div class="table-wrap"([^>]*)>/g)) {
          expect(match[1], `${locale}/${section.id}`).toContain('tabindex="0"');
          expect(match[1], `${locale}/${section.id}`).toContain('role="region"');
          expect(match[1], `${locale}/${section.id}`).toMatch(/aria-label="[^"]+"/);
        }
        for (const match of section.html.matchAll(/href="([^"]+)"/g)) {
          const href = match[1] ?? '';
          if (href.startsWith('#')) continue;
          if (href.startsWith('mailto:')) continue;
          if (href.startsWith('/')) {
            expect(INTERNAL_HREFS.has(href), `${locale}/${section.id}: ${href}`).toBe(true);
            continue;
          }
          const url = new URL(href);
          expect(url.protocol, `${locale}/${section.id}: ${href}`).toBe('https:');
          expect(ALLOWED_EXTERNAL_HOSTS.has(url.hostname), `${locale}/${section.id}: ${href}`).toBe(true);
        }
      }
      const ui = getAhatroveUi(locale);
      for (const match of (ui.notice + ui.morePolicies).matchAll(/href="([^"]+)"/g)) {
        const href = match[1] ?? '';
        expect(INTERNAL_HREFS.has(href), `${locale} ui href: ${href}`).toBe(true);
      }
    }
  });

  it('publishes hreflang alternates and canonical URLs for all 10 language routes', () => {
    expect(AHATROVE_POLICY_PATHS.en).toBe('/privacy/ahatrove');
    expect(AHATROVE_POLICY_PATHS.vi).toBe('/vi/privacy/ahatrove');
    expect(AHATROVE_POLICY_PATHS.zh).toBe('/zh/privacy/ahatrove');
    expect(AHATROVE_HREFLANG.zh).toBe('zh-Hans');
    for (const locale of AHATROVE_LOCALE_ORDER) {
      expect(getAhatroveCanonical(locale as never)).toBe(
        `https://www.tinkerfern.work${AHATROVE_POLICY_PATHS[locale as never]}`,
      );
    }
    const alternates = getAhatroveAlternates();
    expect(alternates).toHaveLength(11);
    expect(alternates.at(-1)).toEqual({
      hreflang: 'x-default',
      href: 'https://www.tinkerfern.work/privacy/ahatrove',
    });
    for (const locale of AHATROVE_LOCALE_ORDER) {
      expect(stripTags(getAhatroveUi(locale as never).h1).length).toBeGreaterThan(3);
    }
  });
});
