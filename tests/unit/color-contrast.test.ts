import { describe, expect, it } from 'vitest';
import {
  bestTextColor,
  contrastRatio,
  evaluateContrast,
  parseHexColor,
  ratioLabel,
  toHex,
} from '../../src/lib/color-contrast';

describe('color contrast', () => {
  it('parses three- and six-digit hex values', () => {
    expect(parseHexColor('#fff')).toEqual({ r: 255, g: 255, b: 255 });
    expect(parseHexColor('000000')).toEqual({ r: 0, g: 0, b: 0 });
    expect(parseHexColor('#1F2937')).toEqual({ r: 31, g: 41, b: 55 });
  });

  it('rejects malformed and alpha values', () => {
    expect(parseHexColor('#12')).toBeNull();
    expect(parseHexColor('#ffff')).toBeNull();
    expect(parseHexColor('not-a-color')).toBeNull();
  });

  it('formats canonical uppercase hex', () => {
    expect(toHex({ r: 31, g: 41, b: 55 })).toBe('#1F2937');
    expect(toHex(parseHexColor('#abc')!)).toBe('#AABBCC');
  });

  it('calculates known WCAG extremes', () => {
    const black = { r: 0, g: 0, b: 0 };
    const white = { r: 255, g: 255, b: 255 };
    expect(contrastRatio(black, white)).toBeCloseTo(21, 2);
    expect(ratioLabel(contrastRatio(black, white))).toBe('21.00:1');
    expect(evaluateContrast(black, white).normalAAA).toBe(true);
  });

  it('evaluates AA and AAA thresholds', () => {
    const result = evaluateContrast({ r: 118, g: 118, b: 118 }, { r: 255, g: 255, b: 255 });
    expect(result.ratio).toBeGreaterThan(4.4);
    expect(result.ratio).toBeLessThan(4.6);
    expect(result.normalAA).toBe(true);
    expect(result.normalAAA).toBe(false);
    expect(result.largeAAA).toBe(true);
  });

  it('chooses the higher-contrast text colour', () => {
    expect(toHex(bestTextColor({ r: 255, g: 255, b: 255 }).color)).toBe('#000000');
    expect(toHex(bestTextColor({ r: 0, g: 0, b: 0 }).color)).toBe('#FFFFFF');
  });
});
