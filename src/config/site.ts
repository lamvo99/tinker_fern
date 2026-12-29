/**
 * Site-wide configuration.
 *
 * Brand and canonical domain are supplied by the owner. Contact and legal
 * details still come from environment variables and must not be invented.
 */
const env = ((import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {}) as Record<
  string,
  string | undefined
>;
/**
 * The canonical origin is intentionally fixed to the host Vercel serves.
 * A build-env override caused production to emit apex canonicals while the
 * live site redirected to www, so the source of truth is this constant.
 */
const rawUrl = 'https://www.tinkerfern.work';
const contactEmailRaw = (env.PUBLIC_CONTACT_EMAIL ?? '').trim();
const contactEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contactEmailRaw)
  ? contactEmailRaw
  : 'qingxun5201314@gmail.com';
const legalNameRaw = (env.PUBLIC_LEGAL_ENTITY ?? '').trim();
const legalName = legalNameRaw || 'XingZhuang';
const gscVerificationRaw = (env.PUBLIC_GSC_VERIFICATION ?? '').trim();
const googleSiteVerification = /^[A-Za-z0-9_-]{6,120}$/.test(gscVerificationRaw) ? gscVerificationRaw : '';

export const SITE = {
  name: 'TinkerFern',
  shortName: 'TinkerFern',
  tagline: 'Local Image, PDF & Data Tools',
  description:
    'Local browser tools to compress and convert images, edit PDFs, clean CSV and JSON, and handle everyday text, developer and calculation tasks. Files stay on your device.',
  url: rawUrl.replace(/\/$/, ''),
  locale: 'en',
  /** Date the static pages were last editorially reviewed (ISO 8601). */
  contentReviewedAt: '2026-12-28',
  /** Public operator/brand name; override with PUBLIC_STUDIO_NAME when needed. */
  studioName: env.PUBLIC_STUDIO_NAME || 'TinkerFern',
  /** TinkerFern is a brand of this publisher (matches the Microsoft Store publisher). */
  brandOf: 'XingZhuang',
  /** Legal/operator identity shown on the About and Contact pages. */
  legalName,
  /** Public support/privacy email. Defaults to the monitored support inbox; override with PUBLIC_CONTACT_EMAIL. */
  contactEmail,
  /** Optional Google Search Console verification token (meta tag). */
  googleSiteVerification,
  themeColor: '#3157D5',
  backgroundColor: '#F7F8FA',
} as const;

export const STORAGE_KEYS = {
  theme: 'tinkerfern.theme.v1',
  favorites: 'tinkerfern.favorites.v1',
  recent: 'tinkerfern.recent.v1',
} as const;

export const FILE_LIMITS = {
  maxImageBytes: 20 * 1024 * 1024,
  maxJsonBytes: 10 * 1024 * 1024,
  maxCsvBytes: 5 * 1024 * 1024,
  maxDiffBytes: 500 * 1024,
  maxTextBytes: 1024 * 1024,
} as const;
