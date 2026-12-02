/**
 * Generates PNG brand assets without external dependencies.
 * The TinkerFern mark is a 2x2 tile arrangement with a plus sign.
 * Run with: npm run icons
 */
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PUBLIC = resolve(HERE, '..', 'public');

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeBuffer = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }

  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const hex = (value) => [
  parseInt(value.slice(1, 3), 16),
  parseInt(value.slice(3, 5), 16),
  parseInt(value.slice(5, 7), 16),
];

/** Supersampled painter: paint(x, y) returns [r,g,b,a] or null for transparent. */
function render(width, height, paint, samples = 3) {
  const buffer = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < samples; sy += 1) {
        for (let sx = 0; sx < samples; sx += 1) {
          const px = (x + (sx + 0.5) / samples) / width;
          const py = (y + (sy + 0.5) / samples) / height;
          const color = paint(px, py);
          if (color) {
            r += color[0] * color[3];
            g += color[1] * color[3];
            b += color[2] * color[3];
            a += color[3];
          }
        }
      }
      const count = samples * samples;
      const alpha = a / count;
      const i = (y * width + x) * 4;
      if (alpha > 0) {
        buffer[i] = Math.round(r / (alpha * count));
        buffer[i + 1] = Math.round(g / (alpha * count));
        buffer[i + 2] = Math.round(b / (alpha * count));
      }
      buffer[i + 3] = Math.round(alpha * 255);
    }
  }
  return buffer;
}

const INK = hex('#0F172A');
const MINT = hex('#62E6C5');
const PERIWINKLE = hex('#8B9CFF');

function inRoundedRect(px, py, x0, y0, x1, y1, radius) {
  if (px < x0 || px > x1 || py < y0 || py > y1) return false;
  const cx = Math.min(Math.max(px, x0 + radius), x1 - radius);
  const cy = Math.min(Math.max(py, y0 + radius), y1 - radius);
  return (
    (px - cx) ** 2 + (py - cy) ** 2 <= radius ** 2 ||
    (px >= x0 + radius && px <= x1 - radius) ||
    (py >= y0 + radius && py <= y1 - radius)
  );
}

/** Paints the TinkerFern mark in a 64x64 coordinate space mapped into 0..1. */
function markPaint(px, py, scale = 0.86, offset = 0.07) {
  const x = ((px - offset) / scale) * 64;
  const y = ((py - offset) / scale) * 64;
  if (x < 0 || x > 64 || y < 0 || y > 64) return null;

  // Plus sign sits in the bottom-right quadrant, drawn above the tiles.
  if (inRoundedRect(x, y, 34, 41.5, 56, 48.5, 3.5)) return MINT;
  if (inRoundedRect(x, y, 41.5, 34, 48.5, 56, 3.5)) return MINT;

  if (inRoundedRect(x, y, 8, 8, 30, 30, 7)) return MINT;
  if (inRoundedRect(x, y, 34, 8, 56, 30, 7)) return PERIWINKLE;
  if (inRoundedRect(x, y, 8, 34, 30, 56, 7)) return PERIWINKLE;
  return null;
}

function iconPaint(px, py, scale, backgroundRadius) {
  if (backgroundRadius > 0) {
    if (!inRoundedRect(px, py, 0, 0, 1, 1, backgroundRadius)) return null;
  }
  return markPaint(px, py, scale) ?? INK;
}

function iconPng(size, scale, backgroundRadius) {
  const rgba = render(size, size, (px, py) => {
    const color = iconPaint(px, py, scale, backgroundRadius);
    return color ? [...color, 1] : null;
  });
  return encodePng(size, size, rgba);
}

function makeOg() {
  const width = 1200;
  const height = 630;
  const bgTop = hex('#0B1220');
  const bgBottom = hex('#16213A');
  const card = hex('#1E2942');

  const rgba = render(
    width,
    height,
    (px, py) => {
      const t = py;
      const base = [
        Math.round(bgTop[0] + (bgBottom[0] - bgTop[0]) * t),
        Math.round(bgTop[1] + (bgBottom[1] - bgTop[1]) * t),
        Math.round(bgTop[2] + (bgBottom[2] - bgTop[2]) * t),
      ];

      // Brand mark, kept square in pixel space.
      const markX = 120;
      const markY = 175;
      const markSize = 280;
      const mx = (px * width - markX) / markSize;
      const my = (py * height - markY) / markSize;
      if (mx >= 0 && mx <= 1 && my >= 0 && my <= 1) {
        const mark = markPaint(mx, my, 0.86, 0.07);
        if (mark) return [...mark, 1];
      }

      // Three abstract tool cards on the right.
      const cards = [
        [0.24, 0.4, MINT],
        [0.44, 0.6, PERIWINKLE],
        [0.64, 0.8, MINT],
      ];
      for (const [top, bottom, accent] of cards) {
        if (inRoundedRect(px, py, 0.62, top, 0.9, bottom, 0.018)) {
          if (inRoundedRect(px, py, 0.65, top + 0.035, 0.685, top + 0.07, 0.009)) return [...accent, 1];
          return [...card, 1];
        }
      }
      return [...base, 1];
    },
    2,
  );

  return encodePng(width, height, rgba);
}

mkdirSync(resolve(PUBLIC, 'icons'), { recursive: true });
writeFileSync(resolve(PUBLIC, 'icons', 'icon-192.png'), iconPng(192, 0.86, 0.22));
writeFileSync(resolve(PUBLIC, 'icons', 'icon-512.png'), iconPng(512, 0.86, 0.22));
writeFileSync(resolve(PUBLIC, 'icons', 'icon-maskable-512.png'), iconPng(512, 0.72, 0));
writeFileSync(resolve(PUBLIC, 'icons', 'apple-touch-icon.png'), iconPng(180, 0.86, 0.22));
writeFileSync(resolve(PUBLIC, 'og-default.png'), makeOg());

// ICO container with one 32x32 PNG payload (supported by current browsers).
const faviconPng = iconPng(32, 0.86, 0.22);
const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
const icoEntry = Buffer.alloc(16);
icoEntry[0] = 32;
icoEntry[1] = 32;
icoEntry[2] = 0;
icoEntry[3] = 0;
icoEntry.writeUInt16LE(1, 4);
icoEntry.writeUInt16LE(32, 6);
icoEntry.writeUInt32LE(faviconPng.length, 8);
icoEntry.writeUInt32LE(22, 12);
writeFileSync(resolve(PUBLIC, 'favicon.ico'), Buffer.concat([icoHeader, icoEntry, faviconPng]));

console.log('Generated TinkerFern icons, favicon.ico and og-default.png');
