import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  BATCHLUME_ARTICLE_PATH,
  BATCHLUME_FAQS,
  BATCHLUME_FEATURE_GROUPS,
  BATCHLUME_FREE_PRO_ROWS,
  BATCHLUME_LIMITATIONS,
  BATCHLUME_PRIVACY_PATH,
  BATCHLUME_PRODUCT_PATH,
  BATCHLUME_SCREENSHOTS,
  BATCHLUME_STORE_URL,
  BATCHLUME_STORE_URL_VI,
  batchlumeStoreUrl,
} from '../../src/data/batchlume';
import { storeCampaignUrl } from '../../src/lib/store-links';
import { getApp } from '../../src/data/apps';

const ROOT = join(process.cwd());

describe('Batchlume product content', () => {
  it('uses the verified Microsoft Store listing with unique campaign codes', () => {
    expect(BATCHLUME_STORE_URL).toBe('https://apps.microsoft.com/detail/9n7dw44s6h13?hl=en-US&gl=US');
    expect(BATCHLUME_STORE_URL_VI).toContain('9n7dw44s6h13');
    expect(BATCHLUME_STORE_URL_VI).toContain('hl=vi-VN');
    expect(BATCHLUME_PRODUCT_PATH).toBe('/apps/batchlume');
    expect(BATCHLUME_PRIVACY_PATH).toBe('/privacy/batchlume');
    expect(BATCHLUME_ARTICLE_PATH).toBe('/guides/introducing-batchlume-batch-image-studio');
    const hero = new URL(batchlumeStoreUrl('batchlume_app_hero'));
    expect(hero.searchParams.get('utm_source')).toBe('tinkerfern');
    expect(hero.searchParams.get('utm_medium')).toBe('website');
    expect(hero.searchParams.get('utm_campaign')).toBe('batchlume_app_hero');
    expect(batchlumeStoreUrl('batchlume_app_hero')).not.toBe(batchlumeStoreUrl('batchlume_app_download'));
    expect(batchlumeStoreUrl('x', 'vi')).toContain('hl=vi-VN');
    const app = getApp('batchlume');
    expect(app).toBeDefined();
    expect(app?.version).toBe('1.1.1');
    expect(app?.platforms).toEqual(['windows']);
    expect(app?.downloads?.windows).toBe(BATCHLUME_STORE_URL);
    expect(app?.price).toContain('US$14.49');
  });

  it('ships verified screenshots and the Batchlume icon locally', () => {
    expect(BATCHLUME_SCREENSHOTS.length).toBeGreaterThanOrEqual(3);
    expect(existsSync(join(ROOT, 'public', 'batchlume', 'batchlume-icon.png'))).toBe(true);
    for (const shot of BATCHLUME_SCREENSHOTS) {
      expect(shot.alt.length).toBeGreaterThan(30);
      expect(shot.width).toBe(1584);
      expect(shot.height).toBe(900);
      expect(existsSync(join(ROOT, 'public', `${shot.basePath.slice(1)}-792.webp`))).toBe(true);
      expect(existsSync(join(ROOT, 'public', `${shot.basePath.slice(1)}-1584.webp`))).toBe(true);
    }
  });

  it('documents Free/Pro pricing and limitations without fabricated claims', () => {
    const rows = BATCHLUME_FREE_PRO_ROWS.map((row) => `${row.feature} ${row.free} ${row.pro}`).join('\n');
    expect(rows).toContain('50 images');
    expect(rows).toContain('Watch Folder');
    expect(rows).toContain('Unlimited custom presets');
    expect(rows).not.toContain('AI');
    const faqs = BATCHLUME_FAQS.map((item) => `${item.question} ${item.answer}`).join('\n');
    expect(faqs).toContain('US$14.49');
    expect(faqs).toContain('one-time');
    expect(faqs).toContain('HEIC/HEIF');
    expect(BATCHLUME_LIMITATIONS.join(' ')).toContain('Windows 10 and Windows 11 x64 only');
    expect(BATCHLUME_FEATURE_GROUPS.map((group) => group.badge)).toContain('Pro');
  });

  it('appends campaign parameters without duplicating them', () => {
    const url = new URL(storeCampaignUrl(BATCHLUME_STORE_URL, 'batchlume_test'));
    expect(url.searchParams.get('hl')).toBe('en-US');
    expect(url.searchParams.get('utm_campaign')).toBe('batchlume_test');
  });
});
