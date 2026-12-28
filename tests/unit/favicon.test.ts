import { describe, expect, it } from 'vitest';
import { buildIco, headSnippet, manifestJson } from '../../src/lib/favicon';
import {
  ANDROID_DENSITIES,
  IOS_APPICON_FILES,
  IOS_CONTENTS_IMAGES,
  MOBILE_FILE_COUNT,
  WINDOWS_FILE_COUNT,
  WINDOWS_ICO_SIZES,
  WINDOWS_PNG_SIZES,
  androidAdaptiveXml,
  androidBackgroundXml,
  iosContentsJson,
  normalizeAndroidName,
  normalizeHexColor,
  windowsReadme,
} from '../../src/lib/app-icons';

describe('favicon helpers', () => {
  it('writes a PNG-based ICO header and directory', () => {
    const pngs = [16, 32, 48].map((size) => ({ size, png: new Uint8Array([size, 0, 0, 0]) }));
    const ico = buildIco(pngs);
    const view = new DataView(ico.buffer);
    expect(view.getUint16(0, true)).toBe(0);
    expect(view.getUint16(2, true)).toBe(1);
    expect(view.getUint16(4, true)).toBe(3);
    expect(ico[6]).toBe(16);
    expect(ico[22]).toBe(32);
    expect(ico[38]).toBe(48);
    expect(view.getUint32(18, true)).toBe(6 + 3 * 16);
    expect(ico.byteLength).toBe(6 + 3 * 16 + 12);
  });

  it('rejects empty and oversized directories', () => {
    expect(() => buildIco([])).toThrow();
    expect(() => buildIco(Array.from({ length: 256 }, () => ({ size: 16, png: new Uint8Array() })))).toThrow();
  });

  it('ships a manifest and head snippet', () => {
    expect(manifestJson()).toContain('android-chrome-512x512.png');
    expect(headSnippet()).toContain('rel="manifest"');
  });

  it('builds the full mobile icon manifest with the expected counts and structure', () => {
    expect(MOBILE_FILE_COUNT).toBe(41);
    expect(IOS_APPICON_FILES).toHaveLength(15);
    expect(IOS_CONTENTS_IMAGES).toHaveLength(20);
    expect(ANDROID_DENSITIES.map((density) => density.legacy)).toEqual([36, 48, 72, 96, 144, 192]);
    expect(ANDROID_DENSITIES.filter((density) => density.foreground !== null)).toHaveLength(5);

    const contents = JSON.parse(iosContentsJson()) as {
      images: Array<{ filename: string; size: string; scale: string }>;
      info: { version: number; author: string };
    };
    expect(contents.info.version).toBe(1);
    expect(contents.images).toHaveLength(20);
    expect(contents.images.at(-1)).toMatchObject({
      filename: 'ItunesArtwork@2x.png',
      size: '1024x1024',
      idiom: 'ios-marketing',
    });
    for (const image of contents.images) {
      expect(IOS_APPICON_FILES.some((file) => file.filename === image.filename)).toBe(true);
    }
  });

  it('builds Android adaptive XML and background resources from a custom file name', () => {
    expect(androidAdaptiveXml('ic_launcher')).toContain('@mipmap/ic_launcher_foreground');
    expect(androidAdaptiveXml('ic_launcher')).toContain('@color/ic_launcher_background');
    expect(androidAdaptiveXml('brand_icon')).toContain('@color/brand_icon_background');
    expect(androidBackgroundXml('brand_icon', '#46AA78')).toContain(
      '<color name="brand_icon_background">#46aa78</color>',
    );
  });

  it('normalizes Android resource names and hex colors', () => {
    expect(normalizeAndroidName('Brand Icon!')).toBe('brand_icon');
    expect(normalizeAndroidName('123 icon')).toBe('ic_123_icon');
    expect(normalizeAndroidName('   ')).toBe('ic_launcher');
    expect(normalizeHexColor('#46AA78')).toBe('#46aa78');
    expect(normalizeHexColor('abc')).toBe('#aabbcc');
    expect(normalizeHexColor('#12')).toBeNull();
    expect(normalizeHexColor('not-a-color')).toBeNull();
  });

  it('defines the complete Windows desktop and mascot package', () => {
    expect(WINDOWS_FILE_COUNT).toBe(24);
    expect(WINDOWS_ICO_SIZES).toContain(256);
    expect(WINDOWS_PNG_SIZES).toContain(512);
    expect(windowsReadme()).toContain('mascot.ico');
    expect(windowsReadme()).toContain('icon.rc');
  });
});
