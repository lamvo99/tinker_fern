import { describe, expect, it } from 'vitest';
import {
  CIVIMORPH_HREFLANG,
  CIVIMORPH_POLICY_META,
  CIVIMORPH_POLICY_PATHS,
  CIVIMORPH_SECTION_COUNT,
  CIVIMORPH_SECTION_IDS,
  getCivimorphAlternates,
  getCivimorphCanonical,
  getCivimorphSections,
} from '../../src/data/civimorph-privacy';
import { EN_SECTIONS } from '../../src/data/civimorph-privacy-en';
import { VI_SECTIONS } from '../../src/data/civimorph-privacy-vi';

const INTERNAL_HREFS = new Set(['/privacy', '/contact']);
const ALLOWED_EXTERNAL_HOSTS = new Set([
  'policies.google.com',
  'developers.google.com',
  'support.google.com',
  'www.tinkerfern.work',
]);

describe('Civimorph privacy policy data', () => {
  it('defines matching final sections in English and Vietnamese', () => {
    expect(CIVIMORPH_SECTION_COUNT).toBe(EN_SECTIONS.length);
    expect(CIVIMORPH_SECTION_COUNT).toBeGreaterThanOrEqual(20);
    expect(VI_SECTIONS).toHaveLength(EN_SECTIONS.length);
    expect(VI_SECTIONS.map((section) => section.id)).toEqual(EN_SECTIONS.map((section) => section.id));
    expect(CIVIMORPH_SECTION_IDS).toEqual(EN_SECTIONS.map((section) => section.id));
    expect(new Set(CIVIMORPH_SECTION_IDS).size).toBe(EN_SECTIONS.length);
    for (const section of [...EN_SECTIONS, ...VI_SECTIONS]) {
      expect(section.title.length, section.id).toBeGreaterThan(2);
      expect(section.html.length, section.id).toBeGreaterThan(80);
      expect(section.html, section.id).toMatch(/<(p|ul|ol|table|div)\b/);
    }
  });

  it('contains no draft, placeholder or internal development markers', () => {
    const forbidden =
      /TODO|PLACEHOLDER|OWNER TO SUPPLY|OWNER CONFIRMATION|Chủ dự án cần xác nhận|example\.com|your-monitored-inbox|\$\{flag|Christmas|DRAFT —|draft policy|bản nháp|NOT READY FOR PUBLICATION|pre-release|com\.example|ca-app-pub|Nightside:/i;
    for (const section of [...EN_SECTIONS, ...VI_SECTIONS]) {
      expect(section.html, section.id).not.toMatch(forbidden);
      expect(section.html, section.id).not.toMatch(/<script\b|onclick=|onerror=/i);
    }
  });

  it('is a final policy and accurately describes the configured Google Play integrations', () => {
    expect(CIVIMORPH_POLICY_META.status).toBe('final');
    expect(CIVIMORPH_POLICY_META.policyVersion).toBe('1.0');
    expect(CIVIMORPH_POLICY_META.version).toBe('2.0.0');
    expect(CIVIMORPH_POLICY_META.effectiveIso).toBe('2026-12-30');

    const enText = EN_SECTIONS.map((section) => `${section.title} ${section.html}`).join('\n');
    const viText = VI_SECTIONS.map((section) => `${section.title} ${section.html}`).join('\n');
    for (const expected of [
      'Google Play Games Services',
      'Google Play Billing',
      'Google AdMob',
      'Google UMP',
      'nightside_main',
      'nightside_pro',
      'save.dat',
      'NSV2',
      'allowBackup',
      'CCPA/CPRA',
      'GDPR',
      'Law No. 91/2025/QH15',
      'Decree No. 356/2025/NĐ-CP',
      'LGPD',
      'PIPEDA',
      'APPI',
      'PIPA',
      'Privacy (Children&rsquo;s Online Privacy) Code 2026',
    ]) {
      expect(enText, `EN missing: ${expected}`).toContain(expected);
    }
    expect(enText).toContain('uses Google Play Games Services for saved games and achievements');
    expect(enText).toContain('processed by Google Play Billing');
    expect(enText).toContain('Google Mobile Ads SDK (AdMob) with Google UMP consent management');
    expect(enText).toContain('not directed to children under 13');
    expect(enText).toContain(
      'does not claim compliance with child-directed advertising or Google Play Families requirements',
    );

    for (const expected of [
      'Google Play Games Services',
      'Google Play Billing',
      'Google AdMob',
      'Google UMP',
      'nightside_main',
      'nightside_pro',
      'save.dat',
      'NSV2',
      'allowBackup',
      'CCPA/CPRA',
      'GDPR',
      'Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15',
      'Nghị định số 356/2025/NĐ-CP',
      'LGPD',
      'PIPEDA',
      'APPI',
      'PIPA',
      'Bộ Quy tắc Quyền riêng tư Trực tuyến cho Trẻ em 2026',
    ]) {
      expect(viText, `VI missing: ${expected}`).toContain(expected);
    }
    expect(viText).toContain('dùng Google Play Games Services cho bản lưu trò chơi và thành tựu');
    expect(viText).toContain('được Google Play Billing xử lý');
    expect(viText).toContain('Google Mobile Ads (AdMob) cùng quản lý sự đồng ý Google UMP');
    expect(viText).toContain('không hướng đến trẻ em dưới 13 tuổi');
    expect(viText).toContain(
      'không tuyên bố tuân thủ quảng cáo hướng đến trẻ em hoặc chương trình Gia đình Google Play',
    );
  });

  it('uses the configured public contact email and includes current-version facts in both languages', () => {
    const email = CIVIMORPH_POLICY_META.contactEmail;
    expect(email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    const enText = EN_SECTIONS.map((section) => section.html).join('\n');
    const viText = VI_SECTIONS.map((section) => section.html).join('\n');
    expect(enText).toContain(email);
    expect(viText).toContain(email);
    for (const text of [enText, viText]) {
      expect(text).toContain('save.dat');
      expect(text).toContain('30');
    }
    expect(enText).toContain('30 days');
    expect(enText).toContain('conflict backups');
    expect(enText).toContain('Erase all progress');
    expect(viText).toContain('30 ngày');
    expect(viText).toContain('bản sao lưu xung đột');
    expect(viText).toContain('Xóa toàn bộ tiến trình');
  });

  it('marks accessible table regions and only uses known safe links', () => {
    for (const section of [...EN_SECTIONS, ...VI_SECTIONS]) {
      for (const match of section.html.matchAll(/<div class="table-wrap"([^>]*)>/g)) {
        expect(match[1], section.id).toContain('tabindex="0"');
        expect(match[1], section.id).toContain('role="region"');
        expect(match[1], section.id).toMatch(/aria-label="[^"]+"/);
      }
      for (const match of section.html.matchAll(/href="([^"]+)"/g)) {
        const href = match[1] ?? '';
        if (href.startsWith('#')) continue;
        if (href.startsWith('mailto:')) continue;
        if (href.startsWith('/')) {
          expect(INTERNAL_HREFS.has(href), `${section.id}: ${href}`).toBe(true);
          continue;
        }
        const url = new URL(href);
        expect(url.protocol, `${section.id}: ${href}`).toBe('https:');
        expect(ALLOWED_EXTERNAL_HOSTS.has(url.hostname), `${section.id}: ${href}`).toBe(true);
      }
    }
  });

  it('publishes hreflang alternates and canonical URLs for both locales', () => {
    expect(CIVIMORPH_POLICY_PATHS).toEqual({ en: '/privacy/civimorph', vi: '/vi/privacy/civimorph' });
    expect(CIVIMORPH_HREFLANG.map((alternate) => alternate.hreflang)).toEqual(['en', 'vi', 'x-default']);
    const alternates = getCivimorphAlternates();
    expect(alternates).toHaveLength(3);
    expect(alternates[0]?.href).toBe('https://www.tinkerfern.work/privacy/civimorph');
    expect(alternates[1]?.href).toBe('https://www.tinkerfern.work/vi/privacy/civimorph');
    expect(alternates[2]?.href).toBe('https://www.tinkerfern.work/privacy/civimorph');
    expect(getCivimorphCanonical('en')).toBe('https://www.tinkerfern.work/privacy/civimorph');
    expect(getCivimorphCanonical('vi')).toBe('https://www.tinkerfern.work/vi/privacy/civimorph');
    expect(getCivimorphSections('en')).toBe(EN_SECTIONS);
    expect(getCivimorphSections('vi')).toBe(VI_SECTIONS);
  });
});
