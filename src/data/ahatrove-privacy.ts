import { SITE } from '../config/site';
import { EN_SECTIONS, EN_UI } from './ahatrove-privacy-en';
import { VI_SECTIONS, VI_UI } from './ahatrove-privacy-vi';
import { KO_SECTIONS, KO_UI } from './ahatrove-privacy-ko';
import { JA_SECTIONS, JA_UI } from './ahatrove-privacy-ja';
import { ZH_SECTIONS, ZH_UI } from './ahatrove-privacy-zh';
import { DE_SECTIONS, DE_UI } from './ahatrove-privacy-de';
import { PT_SECTIONS, PT_UI } from './ahatrove-privacy-pt';
import { ES_SECTIONS, ES_UI } from './ahatrove-privacy-es';
import { IT_SECTIONS, IT_UI } from './ahatrove-privacy-it';
import { FR_SECTIONS, FR_UI } from './ahatrove-privacy-fr';
import type { AhatrovePolicySection, AhatrovePolicyUi } from './ahatrove-privacy-shared';

export type AhatroveLocale = 'en' | 'vi' | 'ko' | 'ja' | 'zh' | 'de' | 'pt' | 'es' | 'it' | 'fr';

export const AHATROVE_LOCALE_ORDER: AhatroveLocale[] = ['en', 'vi', 'ko', 'ja', 'zh', 'de', 'pt', 'es', 'it', 'fr'];

export const AHATROVE_LOCALE_LABELS: Record<AhatroveLocale, string> = {
  en: 'English',
  vi: 'Tiếng Việt',
  ko: '한국어',
  ja: '日本語',
  zh: '简体中文',
  de: 'Deutsch',
  pt: 'Português',
  es: 'Español',
  it: 'Italiano',
  fr: 'Français',
};

export const AHATROVE_HREFLANG: Record<AhatroveLocale, string> = {
  en: 'en',
  vi: 'vi',
  ko: 'ko',
  ja: 'ja',
  zh: 'zh-Hans',
  de: 'de',
  pt: 'pt',
  es: 'es',
  it: 'it',
  fr: 'fr',
};

export const AHATROVE_POLICY_PATHS: Record<AhatroveLocale, string> = {
  en: '/privacy/ahatrove',
  vi: '/vi/privacy/ahatrove',
  ko: '/ko/privacy/ahatrove',
  ja: '/ja/privacy/ahatrove',
  zh: '/zh/privacy/ahatrove',
  de: '/de/privacy/ahatrove',
  pt: '/pt/privacy/ahatrove',
  es: '/es/privacy/ahatrove',
  it: '/it/privacy/ahatrove',
  fr: '/fr/privacy/ahatrove',
};

export const AHATROVE_POLICY_META = {
  appName: 'AhaTrove',
  appId: 'com.xingzhuang.aha_trove',
  version: '2.3.0',
  policyVersion: '1.1',
  effectiveDate: 'January 2, 2027',
  effectiveIso: '2027-01-02',
  status: 'final',
  contactEmail: SITE.contactEmail,
  publisher: SITE.legalName,
} as const;

const UI_BY_LOCALE: Record<AhatroveLocale, AhatrovePolicyUi> = {
  en: EN_UI,
  vi: VI_UI,
  ko: KO_UI,
  ja: JA_UI,
  zh: ZH_UI,
  de: DE_UI,
  pt: PT_UI,
  es: ES_UI,
  it: IT_UI,
  fr: FR_UI,
};

const SECTIONS_BY_LOCALE: Record<AhatroveLocale, AhatrovePolicySection[]> = {
  en: EN_SECTIONS,
  vi: VI_SECTIONS,
  ko: KO_SECTIONS,
  ja: JA_SECTIONS,
  zh: ZH_SECTIONS,
  de: DE_SECTIONS,
  pt: PT_SECTIONS,
  es: ES_SECTIONS,
  it: IT_SECTIONS,
  fr: FR_SECTIONS,
};

export function getAhatroveUi(locale: AhatroveLocale): AhatrovePolicyUi {
  return UI_BY_LOCALE[locale];
}

export function getAhatroveSections(locale: AhatroveLocale): AhatrovePolicySection[] {
  return SECTIONS_BY_LOCALE[locale];
}

export function getAhatroveCanonical(locale: AhatroveLocale): string {
  return new URL(AHATROVE_POLICY_PATHS[locale], SITE.url).href;
}

export function getAhatroveAlternates(): Array<{ hreflang: string; href: string }> {
  return [
    ...AHATROVE_LOCALE_ORDER.map((locale) => ({
      hreflang: AHATROVE_HREFLANG[locale],
      href: getAhatroveCanonical(locale),
    })),
    { hreflang: 'x-default', href: getAhatroveCanonical('en') },
  ];
}

export const AHATROVE_SECTION_IDS = EN_SECTIONS.map((section) => section.id);
export const AHATROVE_SECTION_COUNT = EN_SECTIONS.length;
