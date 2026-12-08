export const FAVICON_PNG_SIZES = [16, 32, 48, 180, 192, 512] as const;
export const ICO_SIZES = [16, 32, 48] as const;

export interface RenderedIcon {
  size: number;
  png: Uint8Array;
}

/** Build a PNG-based ICO container (supported by modern browsers and Windows). */
export function buildIco(icons: RenderedIcon[]): Uint8Array {
  if (icons.length === 0 || icons.length > 255) throw new Error('ICO needs between 1 and 255 images.');
  const headerSize = 6 + icons.length * 16;
  const total = headerSize + icons.reduce((sum, icon) => sum + icon.png.byteLength, 0);
  const bytes = new Uint8Array(total);
  const view = new DataView(bytes.buffer);
  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, icons.length, true);
  let offset = headerSize;
  icons.forEach((icon, index) => {
    const entry = 6 + index * 16;
    bytes[entry] = icon.size >= 256 ? 0 : icon.size;
    bytes[entry + 1] = icon.size >= 256 ? 0 : icon.size;
    bytes[entry + 2] = 0;
    bytes[entry + 3] = 0;
    view.setUint16(entry + 4, 1, true);
    view.setUint16(entry + 6, 32, true);
    view.setUint32(entry + 8, icon.png.byteLength, true);
    view.setUint32(entry + 12, offset, true);
    bytes.set(icon.png, offset);
    offset += icon.png.byteLength;
  });
  return bytes;
}

export function headSnippet(): string {
  return `<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`;
}

export function manifestJson(): string {
  return JSON.stringify(
    {
      icons: [
        { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  );
}
