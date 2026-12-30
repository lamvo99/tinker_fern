import { describe, expect, it } from 'vitest';
import {
  CIVIMORPH_HREFLANG,
  CIVIMORPH_POLICY_META,
  CIVIMORPH_POLICY_PATHS,
  CIVIMORPH_PUBLICATION_GATE_BLOCKERS,
  CIVIMORPH_SECTION_COUNT,
  CIVIMORPH_SECTION_IDS,
  getCivimorphAlternates,
  getCivimorphCanonical,
  getCivimorphSections,
} from '../../src/data/civimorph-privacy';
import { EN_SECTIONS } from '../../src/data/civimorph-privacy-en';
import { VI_SECTIONS } from '../../src/data/civimorph-privacy-vi';

const INTERNAL_HREFS = new Set(['/privacy', '/contact', '/privacy/civimorph', '/vi/privacy/civimorph']);

describe('Civimorph privacy policy data', () => {
  it('defines 55 matching sections in English and Vietnamese', () => {
    expect(CIVIMORPH_SECTION_COUNT).toBe(55);
    expect(EN_SECTIONS).toHaveLength(55);
    expect(VI_SECTIONS).toHaveLength(55);
    expect(VI_SECTIONS.map((section) => section.id)).toEqual(EN_SECTIONS.map((section) => section.id));
    expect(CIVIMORPH_SECTION_IDS).toEqual(EN_SECTIONS.map((section) => section.id));
    expect(new Set(CIVIMORPH_SECTION_IDS).size).toBe(55);
    for (const section of [...EN_SECTIONS, ...VI_SECTIONS]) {
      expect(section.title.length, section.id).toBeGreaterThan(2);
      expect(section.html.length, section.id).toBeGreaterThan(80);
      expect(section.html, section.id).toMatch(/<(p|ul|ol|table|div)\b/);
    }
  });

  it('keeps every section free of unresolved template placeholders', () => {
    for (const section of [...EN_SECTIONS, ...VI_SECTIONS]) {
      expect(section.html, section.id).not.toMatch(
        /TODO|PLACEHOLDER|OWNER TO SUPPLY|example\.com|your-monitored-inbox|\$\{flag|Christmas/,
      );
      expect(section.html, section.id).not.toMatch(/<script\b|onclick=|onerror=/i);
    }
  });

  it('marks the draft publication gate in both languages', () => {
    expect(CIVIMORPH_POLICY_META.status).toBe('draft');
    expect(CIVIMORPH_POLICY_META.publicationStatus).toBe('NOT READY FOR PUBLICATION');
    expect(CIVIMORPH_POLICY_META.publicationStatusVi).toBe('CHƯA SẴN SÀNG CÔNG BỐ');
    expect(CIVIMORPH_PUBLICATION_GATE_BLOCKERS.length).toBeGreaterThanOrEqual(10);
    expect(CIVIMORPH_POLICY_META.supportEmailIsConfirmedForPrivacy).toBe(false);

    const enFinal = EN_SECTIONS.find((section) => section.id === 'document-status');
    const viFinal = VI_SECTIONS.find((section) => section.id === 'document-status');
    expect(enFinal?.html).toContain('NOT READY FOR PUBLICATION');
    expect(viFinal?.html).toContain('CHƯA SẴN SÀNG CÔNG BỐ');
    expect(enFinal?.html).toContain('com.example.nightside');
    expect(viFinal?.html).toContain('com.example.nightside');
  });

  it('uses the configured public contact email and never claims public confirmation', () => {
    const email = CIVIMORPH_POLICY_META.contactEmail;
    expect(email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    for (const section of [...EN_SECTIONS, ...VI_SECTIONS]) {
      if (section.id === 'contact' || section.id === 'controller') {
        expect(section.html, section.id).toContain(email);
      }
    }
    expect(EN_SECTIONS.find((section) => section.id === 'contact')?.html).toContain('Owner confirmation required:');
    expect(VI_SECTIONS.find((section) => section.id === 'contact')?.html).toContain('Chủ dự án cần xác nhận:');
  });

  it('labels owner-confirmation flags and verified code facts in the retention schedule', () => {
    const enRetention = EN_SECTIONS.find((section) => section.id === 'retention')?.html ?? '';
    const viRetention = VI_SECTIONS.find((section) => section.id === 'retention')?.html ?? '';
    expect(enRetention).toContain('Verified in code');
    expect(enRetention).toContain('Owner confirmation required:');
    expect(enRetention).toContain('30 days');
    expect(enRetention).toContain('24 months');
    expect(viRetention).toContain('Đã xác minh trong mã');
    expect(viRetention).toContain('Chủ dự án cần xác nhận:');
    expect(viRetention).toContain('30 ngày');
    expect(viRetention).toContain('24 tháng');
  });

  it('marks accessible table regions and only uses known internal links', () => {
    for (const section of [...EN_SECTIONS, ...VI_SECTIONS]) {
      for (const match of section.html.matchAll(/<div class="table-wrap"([^>]*)>/g)) {
        expect(match[1], section.id).toContain('tabindex="0"');
        expect(match[1], section.id).toContain('role="region"');
        expect(match[1], section.id).toMatch(/aria-label="[^"]+"/);
      }
      for (const match of section.html.matchAll(/href="([^"]+)"/g)) {
        const href = match[1] ?? '';
        if (href.startsWith('#')) continue;
        if (href.startsWith('https://')) continue;
        if (href.startsWith('mailto:')) continue;
        expect(INTERNAL_HREFS.has(href), `${section.id}: ${href}`).toBe(true);
      }
      for (const match of section.html.matchAll(/<a href="https:\/\/([^"/]+)/g)) {
        expect(match[1], section.id).toMatch(/^(policies\.google\.com|developers\.google\.com|support\.google\.com)$/);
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
