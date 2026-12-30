import { SITE } from '../config/site';
import { EN_SECTIONS } from './civimorph-privacy-en';
import { VI_SECTIONS } from './civimorph-privacy-vi';
import type { PolicySection } from './civimorph-privacy-shared';

export type CivimorphLocale = 'en' | 'vi';

export const CIVIMORPH_POLICY_PATHS: Record<CivimorphLocale, string> = {
  en: '/privacy/civimorph',
  vi: '/vi/privacy/civimorph',
};

export const CIVIMORPH_POLICY_META = {
  appName: 'Civimorph: Merge & Evolve',
  version: '2.0.0',
  policyVersion: '1.0',
  effectiveDate: 'December 30, 2026',
  effectiveDateVi: '30 tháng 12 năm 2026',
  effectiveIso: '2026-12-30',
  status: 'final',
  contactEmail: SITE.contactEmail,
} as const;

export const CIVIMORPH_HREFLANG: Array<{ hreflang: string; path: string }> = [
  { hreflang: 'en', path: CIVIMORPH_POLICY_PATHS.en },
  { hreflang: 'vi', path: CIVIMORPH_POLICY_PATHS.vi },
  { hreflang: 'x-default', path: CIVIMORPH_POLICY_PATHS.en },
];

export function getCivimorphSections(locale: CivimorphLocale): PolicySection[] {
  return locale === 'vi' ? VI_SECTIONS : EN_SECTIONS;
}

export function getCivimorphAlternates(): Array<{ hreflang: string; href: string }> {
  return CIVIMORPH_HREFLANG.map((alternate) => ({
    hreflang: alternate.hreflang,
    href: new URL(alternate.path, SITE.url).href,
  }));
}

export function getCivimorphCanonical(locale: CivimorphLocale): string {
  return new URL(CIVIMORPH_POLICY_PATHS[locale], SITE.url).href;
}

export const CIVIMORPH_SECTION_IDS = EN_SECTIONS.map((section) => section.id);
export const CIVIMORPH_SECTION_COUNT = EN_SECTIONS.length;
