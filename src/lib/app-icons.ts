/**
 * Pure helpers and size manifests for app-icon packages.
 * Rendering and ZIP assembly happen locally in the browser.
 */

export type IconMode = 'web' | 'mobile' | 'windows';
export type PreviewFormat = 'png' | 'webp';

export interface AndroidDensity {
  readonly id: string;
  readonly legacy: number;
  readonly foreground: number | null;
}

export const ANDROID_DENSITIES: readonly AndroidDensity[] = [
  { id: 'ldpi', legacy: 36, foreground: null },
  { id: 'mdpi', legacy: 48, foreground: 108 },
  { id: 'hdpi', legacy: 72, foreground: 162 },
  { id: 'xhdpi', legacy: 96, foreground: 216 },
  { id: 'xxhdpi', legacy: 144, foreground: 324 },
  { id: 'xxxhdpi', legacy: 192, foreground: 432 },
];

export const ANDROID_WEB_ICON_SIZE = 512;
export const ANDROID_PLAYSTORE_ICON_SIZE = 512;

export interface IosIconFile {
  readonly filename: string;
  readonly size: number;
}

/** Files physically stored inside ios/AppIcon.appiconset/. */
export const IOS_APPICON_FILES: readonly IosIconFile[] = [
  { filename: 'Icon-App-20x20@1x.png', size: 20 },
  { filename: 'Icon-App-20x20@2x.png', size: 40 },
  { filename: 'Icon-App-20x20@3x.png', size: 60 },
  { filename: 'Icon-App-29x29@1x.png', size: 29 },
  { filename: 'Icon-App-29x29@2x.png', size: 58 },
  { filename: 'Icon-App-29x29@3x.png', size: 87 },
  { filename: 'Icon-App-40x40@1x.png', size: 40 },
  { filename: 'Icon-App-40x40@2x.png', size: 80 },
  { filename: 'Icon-App-40x40@3x.png', size: 120 },
  { filename: 'Icon-App-60x60@2x.png', size: 120 },
  { filename: 'Icon-App-60x60@3x.png', size: 180 },
  { filename: 'Icon-App-76x76@1x.png', size: 76 },
  { filename: 'Icon-App-76x76@2x.png', size: 152 },
  { filename: 'Icon-App-83.5x83.5@2x.png', size: 167 },
  { filename: 'ItunesArtwork@2x.png', size: 1024 },
];

export const IOS_ITUNES_FILES: readonly IosIconFile[] = [
  { filename: 'iTunesArtwork@1x.png', size: 512 },
  { filename: 'iTunesArtwork@2x.png', size: 1024 },
  { filename: 'iTunesArtwork@3x.png', size: 1536 },
];

export interface IosContentsImage {
  readonly idiom?: string;
  readonly size: string;
  readonly scale: string;
  readonly filename: string;
}

/** Contents.json entries matching the standard iPhone/iPad/App Store set. */
export const IOS_CONTENTS_IMAGES: readonly IosContentsImage[] = [
  { idiom: 'iphone', size: '20x20', scale: '2x', filename: 'Icon-App-20x20@2x.png' },
  { idiom: 'iphone', size: '20x20', scale: '3x', filename: 'Icon-App-20x20@3x.png' },
  { idiom: 'iphone', size: '29x29', scale: '1x', filename: 'Icon-App-29x29@1x.png' },
  { idiom: 'iphone', size: '29x29', scale: '2x', filename: 'Icon-App-29x29@2x.png' },
  { idiom: 'iphone', size: '29x29', scale: '3x', filename: 'Icon-App-29x29@3x.png' },
  { idiom: 'iphone', size: '40x40', scale: '2x', filename: 'Icon-App-40x40@2x.png' },
  { idiom: 'iphone', size: '40x40', scale: '3x', filename: 'Icon-App-40x40@3x.png' },
  { idiom: 'iphone', size: '60x60', scale: '2x', filename: 'Icon-App-60x60@2x.png' },
  { idiom: 'iphone', size: '60x60', scale: '3x', filename: 'Icon-App-60x60@3x.png' },
  { idiom: 'iphone', size: '76x76', scale: '2x', filename: 'Icon-App-76x76@2x.png' },
  { idiom: 'ipad', size: '20x20', scale: '1x', filename: 'Icon-App-20x20@1x.png' },
  { idiom: 'ipad', size: '20x20', scale: '2x', filename: 'Icon-App-20x20@2x.png' },
  { idiom: 'ipad', size: '29x29', scale: '1x', filename: 'Icon-App-29x29@1x.png' },
  { idiom: 'ipad', size: '29x29', scale: '2x', filename: 'Icon-App-29x29@2x.png' },
  { idiom: 'ipad', size: '40x40', scale: '1x', filename: 'Icon-App-40x40@1x.png' },
  { idiom: 'ipad', size: '40x40', scale: '2x', filename: 'Icon-App-40x40@2x.png' },
  { idiom: 'ipad', size: '76x76', scale: '1x', filename: 'Icon-App-76x76@1x.png' },
  { idiom: 'ipad', size: '76x76', scale: '2x', filename: 'Icon-App-76x76@2x.png' },
  { idiom: 'ipad', size: '83.5x83.5', scale: '2x', filename: 'Icon-App-83.5x83.5@2x.png' },
  { size: '1024x1024', idiom: 'ios-marketing', scale: '1x', filename: 'ItunesArtwork@2x.png' },
];

export const WINDOWS_PNG_SIZES = [16, 20, 24, 32, 40, 48, 64, 128, 256, 512] as const;
export const WINDOWS_ICO_SIZES = [16, 20, 24, 32, 40, 48, 64, 128, 256] as const;

export const DEFAULT_ANDROID_NAME = 'ic_launcher';
export const DEFAULT_BACKGROUND = '#46aa78';
export const MIN_ZOOM = -30;
export const MAX_ZOOM = 30;

export const MOBILE_FILE_COUNT =
  2 + // android/ic_launcher-web.png and playstore-icon.png
  2 + // adaptive XML files
  1 + // values background color
  ANDROID_DENSITIES.length * 2 +
  ANDROID_DENSITIES.filter((density) => density.foreground !== null).length +
  IOS_ITUNES_FILES.length +
  IOS_APPICON_FILES.length +
  1; // Contents.json

export const WINDOWS_FILE_COUNT = 2 + WINDOWS_PNG_SIZES.length * 2 + 2; // two ICOs, two PNG sets, rc + readme

/** Normalise a user-entered hex colour to lowercase #rrggbb, or return null. */
export function normalizeHexColor(value: string): string | null {
  const raw = value.trim();
  const short = /^#?([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(raw);
  if (short) return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`.toLowerCase();
  const full = /^#?([0-9a-f]{6})$/i.exec(raw);
  return full ? `#${full[1]}`.toLowerCase() : null;
}

/** Android resource names use lowercase letters, digits and underscores. */
export function normalizeAndroidName(value: string): string {
  const cleaned = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48);
  if (!cleaned) return DEFAULT_ANDROID_NAME;
  return /^[0-9]/.test(cleaned) ? `ic_${cleaned}` : cleaned;
}

export function iosContentsJson(): string {
  return JSON.stringify(
    {
      images: IOS_CONTENTS_IMAGES,
      info: { version: 1, author: 'TinkerFern' },
    },
    null,
    4,
  );
}

export function androidAdaptiveXml(name: string): string {
  const resource = normalizeAndroidName(name);
  return `<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <background android:drawable="@color/${resource}_background"/>
  <foreground android:drawable="@mipmap/${resource}_foreground"/>
</adaptive-icon>
`;
}

export function androidBackgroundXml(name: string, color: string): string {
  const resource = normalizeAndroidName(name);
  const hex = normalizeHexColor(color) ?? DEFAULT_BACKGROUND;
  return `<resources>
  <color name="${resource}_background">${hex}</color>
</resources>
`;
}

export function windowsIconRc(): string {
  return `IDI_ICON1 ICON "icon.ico"
IDI_MASCOT1 ICON "mascot.ico"
`;
}

export function windowsReadme(): string {
  return `TinkerFern Windows desktop / mascot icon package
================================================

icon.ico
  Multi-resolution Windows application icon with the chosen background colour:
  16, 20, 24, 32, 40, 48, 64, 128 and 256 px (PNG-compressed entries).

icon-*.png
  16, 20, 24, 32, 40, 48, 64, 128, 256 and 512 px transparent-corner PNGs.
  Use these for installers, Microsoft Store listings, shortcuts or UI assets.

mascot.ico / mascot-*.png
  The uploaded image without the background panel, on a transparent canvas.
  Use mascot.ico for a mascot-style shortcut or taskbar icon, or the PNGs
  in docs, README badges and other transparent placements.

icon.rc
  Example Win32 resource script. Add icon.ico (and optionally mascot.ico) to
  your application resources, then reference the resource ID in your window
  class or executable.

Notes
  - ICO files are PNG-based; Windows Vista and later, Windows 10 and Windows 11
    accept them.
  - Keep the original source image if you need to regenerate at another size.
`;
}

export const ICON_MODES: readonly {
  readonly id: IconMode;
  readonly label: string;
  readonly summary: string;
}[] = [
  {
    id: 'web',
    label: 'Web favicon',
    summary: '8 files · favicon.ico, 16–512 px PNGs, site.webmanifest and head snippet',
  },
  {
    id: 'mobile',
    label: 'iOS + Android app icon',
    summary: `Android · AppIcon.appiconset · iTunesArtwork · ${MOBILE_FILE_COUNT} files with adaptive XML and Play Store icon`,
  },
  {
    id: 'windows',
    label: 'Windows desktop / mascot',
    summary: `icon.ico + icon PNGs + mascot.ico + mascot PNGs + icon.rc + README · ${WINDOWS_FILE_COUNT} files`,
  },
];
