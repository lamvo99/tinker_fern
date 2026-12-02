import { describe, expect, it } from 'vitest';
import { validateAppEntry, type AppEntry } from '../../src/data/apps';
import { buildAppCtaUrl, ctaLabel, detectPlatform, supportedForPlatform } from '../../src/lib/app-cta';

const fixture: AppEntry = {
  id: 'fixture-app',
  slug: 'fixture-app',
  name: 'Fixture',
  tagline: 'Fixture app',
  description:
    'A sufficiently long description of a fixture app that is used only by unit tests and never published anywhere.',
  platforms: ['windows', 'android'],
  requirements: 'Windows 10+; Android 10+',
  privacySummary: 'Files are processed locally.',
  version: '1.0.0',
  price: 'Free tier',
  dataHandling: 'Local processing',
  downloads: {
    windows: 'https://example.com/download/windows',
    android: 'https://play.google.com/store/apps/details?id=example',
  },
  screenshots: [
    { src: '/a.png', alt: 'First fixture screenshot' },
    { src: '/b.png', alt: 'Second fixture screenshot' },
    { src: '/c.png', alt: 'Third fixture screenshot' },
  ],
  icon: '/icon.png',
  features: ['Batch processing', 'Local files', 'Keyboard shortcuts'],
  status: 'verified',
  verifiedAt: '2026-12-02',
};

describe('app model and CTAs', () => {
  it('validates a complete verified app', () => {
    expect(validateAppEntry(fixture)).toEqual([]);
  });

  it('reports missing verified fields', () => {
    const errors = validateAppEntry({
      ...fixture,
      downloads: {},
      screenshots: [],
      features: [],
      verifiedAt: undefined,
    });
    expect(errors.join(' ')).toContain('download URL');
    expect(errors.join(' ')).toContain('3 screenshots');
    expect(errors.join(' ')).toContain('verifiedAt');
  });

  it('does not validate pending apps', () => {
    expect(validateAppEntry({ ...fixture, status: 'pending-verification' })).toEqual([]);
  });

  it('detects desktop, Android and iOS platforms', () => {
    expect(detectPlatform({ platform: 'Windows' }, '')).toBe('windows');
    expect(detectPlatform(undefined, 'Mozilla/5.0 (Linux; Android 14)')).toBe('android');
    expect(detectPlatform(undefined, 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)')).toBe('ios');
    expect(detectPlatform(undefined, 'something-else')).toBe('unknown');
  });

  it('hides CTAs for unsupported platforms and iOS', () => {
    expect(supportedForPlatform(fixture, 'ios')).toBe(false);
    expect(supportedForPlatform(fixture, 'macos')).toBe(false);
    expect(supportedForPlatform(fixture, 'windows')).toBe(true);
    expect(buildAppCtaUrl(fixture, 'ios', 'json-formatter', 'inline')).toBeNull();
  });

  it('adds UTM parameters to the platform URL', () => {
    const url = buildAppCtaUrl(fixture, 'android', 'image-compressor', 'inline');
    expect(url).not.toBeNull();
    const parsed = new URL(url ?? '');
    expect(parsed.searchParams.get('utm_source')).toBe('tinkerfern');
    expect(parsed.searchParams.get('utm_medium')).toBe('web_tool');
    expect(parsed.searchParams.get('utm_campaign')).toBe('image-compressor');
    expect(parsed.searchParams.get('utm_content')).toBe('inline');
  });

  it('labels the CTA per platform', () => {
    expect(ctaLabel(fixture, 'windows')).toContain('Windows');
    expect(ctaLabel(fixture, 'android')).toContain('Android');
  });
});
