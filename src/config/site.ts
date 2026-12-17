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
const contactEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contactEmailRaw) ? contactEmailRaw : '';
const legalName = (env.PUBLIC_LEGAL_ENTITY ?? '').trim();

export const SITE = {
  name: 'TinkerFern',
  shortName: 'TinkerFern',
  tagline: 'Simple, Useful Online Tools',
  description:
    'Simple, useful, privacy-friendly online tools for text, data, images, colors and everyday calculations. Everything runs locally in your browser.',
  url: rawUrl.replace(/\/$/, ''),
  locale: 'en',
  /** Date the static pages were last editorially reviewed (ISO 8601). */
  contentReviewedAt: '2026-12-07',
  /** Public operator/brand name; override with PUBLIC_STUDIO_NAME when needed. */
  studioName: env.PUBLIC_STUDIO_NAME || 'TinkerFern',
  /** Optional legal entity name. Leave empty until the owner supplies the real legal identity. */
  legalName,
  /** Validated public support/privacy email. Empty means the contact page explains the fallback. */
  contactEmail,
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
  maxJsonBytes: 1024 * 1024,
  maxDiffBytes: 500 * 1024,
  maxTextBytes: 1024 * 1024,
} as const;
