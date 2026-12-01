import { describe, expect, it } from 'vitest';
import {
  contrastLabel,
  contrastRatio,
  formatHsl,
  formatRgb,
  generatePalette,
  hexToRgb,
  hslToRgb,
  normalizeHex,
  paletteToCssVariables,
  paletteToJson,
  rgbToHex,
  rgbToHsl,
} from '../../src/lib/color';

describe('color utilities', () => {
  it('normalizes shorthand and long HEX', () => {
    expect(normalizeHex('#0af')).toBe('#00AAFF');
    expect(normalizeHex('3157d5')).toBe('#3157D5');
    expect(normalizeHex('#FFFFFF')).toBe('#FFFFFF');
    expect(normalizeHex('#12345')).toBeNull();
    expect(normalizeHex('nope')).toBeNull();
    expect(normalizeHex('#GGGGGG')).toBeNull();
    expect(normalizeHex('#12345678')).toBeNull();
  });

  it('converts known colors between RGB and HSL', () => {
    expect(hexToRgb('#FF0000')).toEqual({ r: 255, g: 0, b: 0 });
    expect(rgbToHex({ r: 0, g: 0, b: 0 })).toBe('#000000');
    expect(rgbToHsl({ r: 255, g: 0, b: 0 })).toEqual({ h: 0, s: 100, l: 50 });
    expect(formatRgb({ r: 49, g: 87, b: 213 })).toBe('rgb(49, 87, 213)');
    expect(formatHsl({ h: 226, s: 66, l: 51 })).toBe('hsl(226, 66%, 51%)');
  });

  it('round-trips RGB → HSL → RGB within one channel', () => {
    const colors = [
      { r: 49, g: 87, b: 213 },
      { r: 255, g: 255, b: 255 },
      { r: 0, g: 0, b: 0 },
      { r: 18, g: 32, b: 43 },
      { r: 250, g: 128, b: 3 },
    ];
    for (const color of colors) {
      const roundTrip = hslToRgb(rgbToHsl(color));
      expect(Math.abs(roundTrip.r - color.r)).toBeLessThanOrEqual(1);
      expect(Math.abs(roundTrip.g - color.g)).toBeLessThanOrEqual(1);
      expect(Math.abs(roundTrip.b - color.b)).toBeLessThanOrEqual(1);
    }
  });

  it('computes WCAG contrast ratios', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FFFFFF', '#FFFFFF')).toBeCloseTo(1, 5);
    expect(contrastRatio('#777777', '#FFFFFF')).toBeLessThan(4.5);
    expect(contrastRatio('not-a-color', '#FFFFFF')).toBe(0);
  });

  it('reports AA and AAA thresholds', () => {
    const black = contrastLabel(21);
    expect(black).toEqual({ aaNormal: true, aaLarge: true, aaaNormal: true });
    const mid = contrastLabel(3.5);
    expect(mid.aaNormal).toBe(false);
    expect(mid.aaLarge).toBe(true);
    expect(mid.aaaNormal).toBe(false);
  });

  it('generates deterministic palettes for each mode', () => {
    for (const mode of ['analogous', 'complementary', 'triadic', 'monochromatic'] as const) {
      const first = generatePalette('#3157D5', mode, 5);
      const second = generatePalette('#3157D5', mode, 5);
      expect(first).toEqual(second);
      expect(first).toHaveLength(5);
      for (const color of first) expect(color).toMatch(/^#[0-9A-F]{6}$/);
    }
  });

  it('clamps palette counts to the documented 3–8 range', () => {
    expect(generatePalette('#3157D5', 'analogous', 2)).toHaveLength(3);
    expect(generatePalette('#3157D5', 'analogous', 9)).toHaveLength(8);
    expect(generatePalette('zzz', 'triadic', 5)).toEqual([]);
  });

  it('produces valid CSS and JSON exports', () => {
    const palette = generatePalette('#3157D5', 'analogous', 4);
    const css = paletteToCssVariables(palette);
    expect(css).toContain(':root {');
    expect(css).toContain('--palette-1:');
    expect(css).toContain(palette[0] as string);
    const json = JSON.parse(paletteToJson(palette)) as { colors: string[] };
    expect(json.colors).toEqual(palette);
  });
});
