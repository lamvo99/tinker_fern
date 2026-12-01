/** Color conversion with strict range validation. */
import {
  formatHsl,
  formatRgb,
  hexToRgb,
  hslToRgb,
  normalizeHex,
  rgbToHex,
  rgbToHsl,
  type HSL,
  type RGB,
} from '../../lib/color';

export type ColorMode = 'hex' | 'rgb' | 'hsl';

export interface ColorConversion {
  hex: string;
  rgb: RGB;
  hsl: HSL;
  rgbText: string;
  hslText: string;
  preview: string;
}

export type ColorResult = { ok: true; value: ColorConversion } | { ok: false; error: string };

function isIntegerInRange(value: number, min: number, max: number): boolean {
  return Number.isInteger(value) && value >= min && value <= max;
}

function parseThree(raw: string): number[] | null {
  const cleaned = raw
    .replace(/^rgb(a)?\(/i, '')
    .replace(/^hsl(a)?\(/i, '')
    .replace(/\)$/, '')
    .replace(/[%]/g, '')
    .trim();
  if (!cleaned) return null;
  const parts = cleaned.split(/[\s,]+/).filter(Boolean);
  if (parts.length !== 3) return null;
  const numbers = parts.map((part) => Number(part));
  if (numbers.some((number) => !Number.isFinite(number))) return null;
  return numbers;
}

export function parseRgbInput(raw: string): RGB | null {
  if (/\b(rgba|hsla)\s*\(/i.test(raw)) return null;
  const numbers = parseThree(raw);
  if (!numbers) return null;
  const [r, g, b] = numbers as [number, number, number];
  if (!isIntegerInRange(r, 0, 255) || !isIntegerInRange(g, 0, 255) || !isIntegerInRange(b, 0, 255)) return null;
  return { r, g, b };
}

export function parseHslInput(raw: string): HSL | null {
  if (/\b(rgba|hsla)\s*\(/i.test(raw)) return null;
  const numbers = parseThree(raw);
  if (!numbers) return null;
  const [h, s, l] = numbers as [number, number, number];
  if (!Number.isFinite(h) || h < 0 || h > 360) return null;
  if (!Number.isFinite(s) || s < 0 || s > 100) return null;
  if (!Number.isFinite(l) || l < 0 || l > 100) return null;
  return { h, s, l };
}

export function convertColor(mode: ColorMode, raw: string): ColorResult {
  if (!raw.trim()) return { ok: false, error: 'Enter a color value.' };

  let rgb: RGB | null = null;
  if (mode === 'hex') {
    const normalized = normalizeHex(raw);
    if (!normalized) {
      return { ok: false, error: 'Enter a 3- or 6-digit HEX color, for example #3157D5 or #0af.' };
    }
    rgb = hexToRgb(normalized);
  } else if (mode === 'rgb') {
    rgb = parseRgbInput(raw);
    if (!rgb) return { ok: false, error: 'Enter three whole numbers from 0 to 255, for example 49, 87, 213.' };
  } else {
    const hsl = parseHslInput(raw);
    if (!hsl) return { ok: false, error: 'Enter H 0–360, S 0–100 and L 0–100, for example 226, 66%, 51%.' };
    rgb = hslToRgb(hsl);
  }

  if (!rgb) return { ok: false, error: 'That color could not be parsed.' };
  const hsl = rgbToHsl(rgb);
  const hex = rgbToHex(rgb);
  return {
    ok: true,
    value: {
      hex,
      rgb,
      hsl,
      rgbText: formatRgb(rgb),
      hslText: formatHsl(hsl),
      preview: hex,
    },
  };
}

export function roundTripRgb(rgb: RGB): RGB {
  return hslToRgb(rgbToHsl(rgb));
}
