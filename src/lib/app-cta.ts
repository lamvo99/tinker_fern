/** Platform detection and UTM construction for verified app CTAs. */
import type { AppEntry } from '../data/apps';

export type AppPlatform = 'windows' | 'macos' | 'linux' | 'android' | 'ios';

const PLATFORM_MAP: Record<string, AppPlatform | 'unknown'> = {
  windows: 'windows',
  win32: 'windows',
  macos: 'macos',
  mac: 'macos',
  linux: 'linux',
  android: 'android',
  ios: 'ios',
  ipados: 'ios',
};

export function detectPlatform(
  userAgentData: { platform?: string } | undefined,
  userAgent: string,
): AppPlatform | 'unknown' {
  const declared = userAgentData?.platform?.toLowerCase();
  if (declared && PLATFORM_MAP[declared]) return PLATFORM_MAP[declared];

  const ua = userAgent.toLowerCase();
  if (/android/.test(ua)) return 'android';
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/windows/.test(ua)) return 'windows';
  if (/macintosh|mac os x/.test(ua)) return 'macos';
  if (/linux/.test(ua)) return 'linux';
  return 'unknown';
}

/** iOS and unsupported platforms should not see a desktop download CTA. */
export function supportedForPlatform(app: AppEntry, platform: AppPlatform | 'unknown'): boolean {
  if (platform === 'unknown' || platform === 'ios') return false;
  const url = app.downloads?.[platform];
  return typeof url === 'string' && /^https:\/\//.test(url);
}

export function buildAppCtaUrl(
  app: AppEntry,
  platform: AppPlatform | 'unknown',
  toolSlug: string,
  placement: string,
): string | null {
  if (!supportedForPlatform(app, platform)) return null;
  const raw = app.downloads?.[platform as AppPlatform];
  if (!raw) return null;
  try {
    const url = new URL(raw);
    url.searchParams.set('utm_source', 'tinkerfern');
    url.searchParams.set('utm_medium', 'web_tool');
    url.searchParams.set('utm_campaign', toolSlug);
    url.searchParams.set('utm_content', placement);
    return url.href;
  } catch {
    return null;
  }
}

export function ctaLabel(app: AppEntry, platform: AppPlatform | 'unknown'): string {
  if (platform === 'android') return `Get ${app.name} for Android`;
  if (platform === 'windows') return `Get ${app.name} for Windows`;
  if (platform === 'macos') return `Get ${app.name} for macOS`;
  if (platform === 'linux') return `Get ${app.name} for Linux`;
  return `Get ${app.name}`;
}
