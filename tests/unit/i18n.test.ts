import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, LOCALES, TRANSLATED_LOCALES, localeByCode, localizedPath } from '../../src/i18n/config';
import { HOME_COPY } from '../../src/i18n/home';
import { CHROME } from '../../src/i18n/chrome';
import { SHELL } from '../../src/i18n/shell';

describe('i18n configuration', () => {
  it('exposes English plus twelve translated locales', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(TRANSLATED_LOCALES).toHaveLength(12);
    expect(new Set(LOCALES.map((locale) => locale.code)).size).toBe(LOCALES.length);
    expect(new Set(LOCALES.map((locale) => locale.path)).size).toBe(LOCALES.length);
  });

  it('maps paths and finds locales', () => {
    expect(localizedPath('en')).toBe('/');
    expect(localizedPath('es')).toBe('/es');
    expect(localeByCode('ja').hreflang).toBe('ja');
    expect(localeByCode('unknown').code).toBe('en');
  });

  it('has complete home copy and valid metadata lengths', () => {
    for (const locale of LOCALES) {
      const copy = HOME_COPY[locale.code];
      expect(copy, locale.code).toBeDefined();
      expect(copy.metaTitle.length + ' | TinkerFern'.length, locale.code).toBeLessThanOrEqual(60);
      const minimum = ['ja', 'ko', 'zh'].includes(locale.code) ? 50 : 110;
      expect(copy.metaDescription.length, locale.code).toBeGreaterThanOrEqual(minimum);
      expect(copy.metaDescription.length, locale.code).toBeLessThanOrEqual(160);
      expect(copy.quickLinks.length, locale.code).toBeGreaterThanOrEqual(4);
      expect(copy.popularTools.length, locale.code).toBeGreaterThanOrEqual(6);
      expect(copy.benefits.length, locale.code).toBeGreaterThanOrEqual(3);
      expect(copy.faqs.length, locale.code).toBeGreaterThanOrEqual(4);
    }
  });

  it('has complete chrome and shell copy', () => {
    for (const locale of TRANSLATED_LOCALES) {
      const chrome = CHROME[locale.code as keyof typeof CHROME];
      expect(
        Object.values(chrome).every((value) => value.trim().length > 0),
        locale.code,
      ).toBe(true);
      const shell = SHELL[locale.code];
      expect(
        Object.values(shell).every((value) => value.trim().length > 0),
        locale.code,
      ).toBe(true);
    }
  });
});
