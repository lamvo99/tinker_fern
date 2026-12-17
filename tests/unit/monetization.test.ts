import { describe, expect, it } from 'vitest';
import { AD_ALLOWED_TOOL_IDS, canPlaceAd, isSensitiveTool } from '../../src/config/monetization';

describe('ad placement policy', () => {
  it('never allows ads on secret, token, text/file or data inspection tools', () => {
    for (const tool of [
      'password-generator',
      'jwt-decoder',
      'hash-generator',
      'base64',
      'exif-remover',
      'image-compressor',
      'merge-pdf',
      'json-formatter',
    ]) {
      expect(isSensitiveTool(tool), tool).toBe(true);
      expect(canPlaceAd({ kind: 'tool', toolId: tool, adsEnabled: true, client: 'pub-test' }), tool).toBe(false);
    }
  });

  it('allows ads only on allowlisted non-sensitive tools and guides when enabled', () => {
    for (const tool of AD_ALLOWED_TOOL_IDS) {
      expect(isSensitiveTool(tool), tool).toBe(false);
      expect(canPlaceAd({ kind: 'tool', toolId: tool, adsEnabled: true, client: 'pub-test' }), tool).toBe(true);
    }
    expect(canPlaceAd({ kind: 'guide', adsEnabled: true, client: 'pub-test' })).toBe(true);
  });

  it('renders no slots when ads are disabled or no client is configured', () => {
    expect(canPlaceAd({ kind: 'guide', adsEnabled: false, client: 'pub-test' })).toBe(false);
    expect(canPlaceAd({ kind: 'tool', toolId: 'color-converter', adsEnabled: true, client: '' })).toBe(false);
    expect(canPlaceAd({ kind: 'tool', adsEnabled: true, client: 'pub-test' })).toBe(false);
  });
});
