/**
 * App catalog. Only entries whose claims, screenshots and official download
 * links have been verified are published; unverified entries stay pending
 * with empty fields so no detail page is generated.
 */
import type { AppPlatform } from '../lib/app-cta';
import { NAMERLY_LAST_VERIFIED, NAMERLY_SCREENSHOTS, NAMERLY_STORE_URL } from './namerly';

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
    id: 'pixora',
    slug: 'pixora',
    name: 'Pixora',
    tagline: 'Pending verification',
    platforms: [],
    status: 'pending-verification',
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
      'Live preview of original and proposed filenames before anything is written',
      'Duplicate-target, existing-file, invalid-name and reserved-name detection',
      'Transactional two-phase renaming with a durable local journal',
      'Local history, verified undo and startup recovery for interrupted batches',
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
