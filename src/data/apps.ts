/**
 * App catalog. Only entries whose claims, screenshots and official download
 * links have been verified are published; unverified entries stay pending
 * with empty fields so no detail page is generated.
 */
import type { AppPlatform } from '../lib/app-cta';
import { NAMERLY_LAST_VERIFIED, NAMERLY_SCREENSHOTS, NAMERLY_STORE_URL } from './namerly';
import { BATCHLUME_LAST_VERIFIED, BATCHLUME_SCREENSHOTS, BATCHLUME_STORE_URL } from './batchlume';

export interface AppScreenshot {
  src: string;
  alt: string;
}

export interface AppEntry {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description?: string;
  platforms: AppPlatform[];
  requirements?: string;
  privacySummary?: string;
  version?: string;
  price?: string;
  dataHandling?: string;
  /** Official HTTPS download URLs per platform. */
  downloads?: Partial<Record<AppPlatform, string>>;
  screenshots?: AppScreenshot[];
  icon?: string;
  features?: string[];
  relatedTools?: string[];
  status: 'verified' | 'pending-verification';
  verifiedAt?: string;
}

export const APPS: AppEntry[] = [
  {
    id: 'batchlume',
    slug: 'batchlume',
    name: 'Batchlume',
    tagline: 'Local-first batch image processing for Windows',
    description:
      'Local-first Windows batch image studio for resize, crop, conversion, compression, watermarks and rename workflows. Free download; Pro is one-time.',
    platforms: ['windows'],
    requirements: 'Windows 10 (64-bit) or Windows 11, x64 desktop.',
    privacySummary:
      'Images are processed locally on your Windows device. Batchlume has no account system, no publisher backend, no cloud image upload, and no analytics, telemetry or advertising SDK. Only Microsoft Store APIs handle optional Pro licensing.',
    version: '1.1.1',
    price: 'Free edition; Batchlume Pro Lifetime is US$14.49 one-time via Microsoft Store (localized by market)',
    dataHandling:
      'Local Windows image processing with local SQLite settings, presets, history and Watch Folder rules. Microsoft Store APIs handle the optional Pro product, purchase and licence checks.',
    downloads: {
      windows: BATCHLUME_STORE_URL,
    },
    screenshots: BATCHLUME_SCREENSHOTS.map((shot) => ({
      src: `${shot.basePath}-1584.webp`,
      alt: shot.alt,
    })),
    icon: '/batchlume/batchlume-icon.png',
    features: [
      'Saved workflows for resize, crop, padding, format conversion, quality, watermark and rename rules',
      'Real encoded preview before writing outputs; side-by-side preview in Pro',
      'Safe local export with read-only sources, collision checks and per-file results',
      'Free batches up to 50 images; Pro removes the cap and adds output profiles',
      'Pro Watch Folder automation while Batchlume is open and batchlume-cli.exe scripts',
      'No account, no upload, no analytics, telemetry or advertising SDK',
    ],
    relatedTools: ['image-compressor', 'exif-remover', 'heic-to-jpg', 'csv-cleaner'],
    status: 'verified',
    verifiedAt: BATCHLUME_LAST_VERIFIED,
  },
  {
    id: 'namerly',
    slug: 'namerly',
    name: 'Namerly',
    tagline: 'Safe batch file renaming for Windows',
    description:
      'Namerly is a local-first Windows batch file renamer with live preview, conflict detection, transactional undo and recovery. Free download; Pro US$4.99.',
    platforms: ['windows'],
    requirements: 'Windows 10 version 1809 or later, or Windows 11, 64-bit.',
    privacySummary:
      'Files, names and metadata are processed locally on your Windows device. Namerly has no account system, no cloud upload for renaming and no analytics or advertising SDK.',
    version: '1.0.1',
    price: 'Free edition; Namerly Pro is US$4.99 one-time lifetime via Microsoft Store',
    dataHandling:
      'Local Windows processing with local SQLite history; Microsoft Store APIs handle Pro product, purchase and license checks.',
    downloads: {
      windows: NAMERLY_STORE_URL,
    },
    screenshots: NAMERLY_SCREENSHOTS.map((shot) => ({
      src: `${shot.basePath}-1600.webp`,
      alt: shot.alt,
    })),
    icon: '/namerly/namerly-icon.png',
    features: [
      'Local history with per-file verification and verified undo when files still match',
      'Transactional two-phase renaming with startup recovery for interrupted batches',
      'Live preview of original and proposed filenames before anything is written',
      'Duplicate-target, existing-file, invalid-name and reserved-name detection',
      'Free rules: prefix, suffix, literal replace, remove, insert, numbering and case conversion',
      'Pro rules and workflows: regex, metadata/EXIF tokens, recursive folders and advanced filters',
    ],
    relatedTools: [],
    status: 'verified',
    verifiedAt: NAMERLY_LAST_VERIFIED,
  },
];

export function validateAppEntry(app: AppEntry): string[] {
  if (app.status !== 'verified') return [];
  const errors: string[] = [];
  if (!app.description || app.description.length < 80) errors.push('description must be at least 80 characters');
  if (app.platforms.length === 0) errors.push('at least one platform is required');
  if (!app.requirements) errors.push('requirements are required');
  if (!app.privacySummary) errors.push('privacySummary is required');
  if (!app.version) errors.push('version is required');
  if (!app.price) errors.push('price/free-tier is required');
  if (!app.dataHandling) errors.push('dataHandling is required');
  if (!app.features || app.features.length < 3) errors.push('at least 3 features are required');
  if (!app.screenshots || app.screenshots.length < 3) errors.push('at least 3 screenshots are required');
  for (const shot of app.screenshots ?? []) {
    if (!shot.src || !shot.alt || shot.alt.length < 8) errors.push('every screenshot needs a descriptive alt');
  }
  if (!app.icon) errors.push('icon is required');
  for (const platform of app.platforms) {
    const url = app.downloads?.[platform];
    if (!url || !/^https:\/\//.test(url)) errors.push(`missing HTTPS download URL for ${platform}`);
  }
  if (!app.verifiedAt || !/^\d{4}-\d{2}-\d{2}$/.test(app.verifiedAt)) errors.push('verifiedAt is required');
  return errors;
}

for (const app of APPS) {
  const errors = validateAppEntry(app);
  if (errors.length > 0) {
    throw new Error(`App "${app.slug}" is marked verified but invalid: ${errors.join('; ')}`);
  }
}

export const VERIFIED_APPS = APPS.filter((app) => app.status === 'verified');

export function getApp(slug: string): AppEntry | undefined {
  return VERIFIED_APPS.find((app) => app.slug === slug);
}
