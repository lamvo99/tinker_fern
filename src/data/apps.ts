/**
 * App catalog — intentionally empty of published entries.
 *
 * Pixora and Namerly metadata (features, platform requirements, screenshots and
 * official download URLs) has not been supplied or verified. Per the docs, no
 * app detail page may publish with invented claims or unverified links.
 * Add a verified entry here and it is picked up by /apps and /apps/[slug].
 */
export interface AppEntry {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  platforms: string[];
  requirements: string;
  privacySummary: string;
  downloadUrl: string;
  downloadLabel: string;
  useCases: string[];
  status: 'verified' | 'pending-verification';
}

export const APPS: AppEntry[] = [
  {
    id: 'pixora',
    slug: 'pixora',
    name: 'Pixora',
    tagline: 'Pending verification',
    platforms: [],
    requirements: '',
    privacySummary: '',
    downloadUrl: '',
    downloadLabel: '',
    useCases: [],
    status: 'pending-verification',
  },
  {
    id: 'namerly',
    slug: 'namerly',
    name: 'Namerly',
    tagline: 'Pending verification',
    platforms: [],
    requirements: '',
    privacySummary: '',
    downloadUrl: '',
    downloadLabel: '',
    useCases: [],
    status: 'pending-verification',
  },
];

export const VERIFIED_APPS = APPS.filter((app) => app.status === 'verified');

export function getApp(slug: string): AppEntry | undefined {
  return VERIFIED_APPS.find((app) => app.slug === slug);
}
