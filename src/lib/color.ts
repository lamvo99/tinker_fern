/** Pure color parsing, conversion and contrast utilities (no DOM, unit-testable). */

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export type PaletteMode = 'analogous' | 'complementary' | 'triadic' | 'monochromatic';

export function normalizeHex(input: string): string | null {
  const value = input.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(value)) return null;
  const expanded =
    value.length === 3
      ? value
          .split('')
          .map((char) => char + char)
          .join('')
      : value;
  return `#${expanded.toUpperCase()}`;
}

export function hexToRgb(hex: string): RGB | null {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;
  return {
    r: parseInt(normalized.slice(1, 3), 16),
    g: parseInt(normalized.slice(3, 5), 16),
    b: parseInt(normalized.slice(5, 7), 16),
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const clamp = (value: number): number => Math.min(255, Math.max(0, Math.round(value)));
  return `#${[clamp(r), clamp(g), clamp(b)]
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn:
        h = ((gn - bn) / delta) % 6;
        break;
      case gn:
        h = (bn - rn) / delta + 2;
        break;
      default:
        h = (rn - gn) / delta + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  return { h, s: s * 100, l: l * 100 };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.min(100, Math.max(0, s)) / 100;
  const light = Math.min(100, Math.max(0, l)) / 100;

  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;

  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (hue < 60) [rp, gp, bp] = [c, x, 0];
  else if (hue < 120) [rp, gp, bp] = [x, c, 0];
  else if (hue < 180) [rp, gp, bp] = [0, c, x];
  else if (hue < 240) [rp, gp, bp] = [0, x, c];
  else if (hue < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];

  return {
    r: Math.round((rp + m) * 255),
    g: Math.round((gp + m) * 255),
    b: Math.round((bp + m) * 255),
  };
}

export function formatRgb(rgb: RGB): string {
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}

export function formatHsl(hsl: HSL): string {
  return `hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%)`;
}

export function relativeLuminance({ r, g, b }: RGB): number {
  const channel = (value: number): number => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return 0;
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const light = Math.max(la, lb);
  const dark = Math.min(la, lb);
  return (light + 0.05) / (dark + 0.05);
}

export function contrastLabel(ratio: number): { aaNormal: boolean; aaLarge: boolean; aaaNormal: boolean } {
  return {
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3,
    aaaNormal: ratio >= 7,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function generatePalette(seedHex: string, mode: PaletteMode, count: number): string[] {
  const rgb = hexToRgb(seedHex);
  if (!rgb) return [];
  const total = clamp(Math.round(count), 3, 8);
  const { h, s, l } = rgbToHsl(rgb);
  const palette: string[] = [];

  const push = (hue: number, sat: number, light: number): void => {
    palette.push(rgbToHex(hslToRgb({ h: hue, s: clamp(sat, 0, 100), l: clamp(light, 0, 100) })));
  };

  if (mode === 'monochromatic') {
    for (let index = 0; index < total; index += 1) {
      const step = total === 1 ? 0 : index / (total - 1);
      const light = clamp(18 + step * 68, 8, 94);
      push(h, s, light);
    }
    return palette;
  }

  if (mode === 'complementary') {
    // Alternate the seed hue and its opposite, varying lightness slightly.
    for (let index = 0; index < total; index += 1) {
      const hue = index % 2 === 0 ? h : h + 180;
      const offset = Math.floor(index / 2);
      const light = clamp(l + (offset - 1) * 12, 16, 88);
      push(hue, s, light);
    }
    return palette;
  }

  if (mode === 'triadic') {
    const hues = [h, h + 120, h + 240];
    for (let index = 0; index < total; index += 1) {
      const hue = hues[index % 3] ?? h;
      const offset = Math.floor(index / 3);
      const light = clamp(l + offset * 14, 18, 86);
      push(hue, s, light);
    }
    return palette;
  }

  // Analogous: spread around the seed hue.
  const span = 60;
  for (let index = 0; index < total; index += 1) {
    const step = total === 1 ? 0 : index / (total - 1);
    const hue = h - span / 2 + step * span;
    push(hue, s, clamp(l + (step - 0.5) * 18, 20, 84));
  }
  return palette;
}

export function paletteToCssVariables(palette: string[]): string {
  return `:root {\n${palette.map((color, index) => `  --palette-${index + 1}: ${color};`).join('\n')}\n}`;
}

export function paletteToJson(palette: string[]): string {
  return JSON.stringify({ colors: palette }, null, 2);
}
