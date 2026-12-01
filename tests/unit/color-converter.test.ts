import { describe, expect, it } from 'vitest';
import { convertColor, parseHslInput, parseRgbInput, roundTripRgb } from '../../src/tools/color-converter/logic';

describe('color converter', () => {
  it('converts HEX to RGB and HSL', () => {
    const result = convertColor('hex', '#FF0000');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.rgb).toEqual({ r: 255, g: 0, b: 0 });
      expect(result.value.rgbText).toBe('rgb(255, 0, 0)');
      expect(result.value.hslText).toBe('hsl(0, 100%, 50%)');
      expect(result.value.hex).toBe('#FF0000');
    }
  });

  it('expands shorthand HEX and displays uppercase', () => {
    const result = convertColor('hex', '#0af');
    expect(result.ok && result.value.hex).toBe('#00AAFF');
  });

  it('accepts RGB with commas, spaces or rgb() wrapper', () => {
    expect(parseRgbInput('49, 87, 213')).toEqual({ r: 49, g: 87, b: 213 });
    expect(parseRgbInput('49 87 213')).toEqual({ r: 49, g: 87, b: 213 });
    expect(parseRgbInput('rgb(49,87,213)')).toEqual({ r: 49, g: 87, b: 213 });
  });

  it('accepts HSL boundaries and rejects out-of-range values', () => {
    expect(parseHslInput('360, 100, 100')).toEqual({ h: 360, s: 100, l: 100 });
    expect(parseHslInput('0, 0, 0')).toEqual({ h: 0, s: 0, l: 0 });
    expect(parseHslInput('361, 50, 50')).toBeNull();
    expect(parseHslInput('180, 101, 50')).toBeNull();
    expect(parseHslInput('180, 50, -1')).toBeNull();
    expect(parseRgbInput('256, 0, 0')).toBeNull();
    expect(parseRgbInput('-1, 0, 0')).toBeNull();
    expect(parseRgbInput('10.5, 0, 0')).toBeNull();
  });

  it('rejects alpha syntax and malformed values', () => {
    expect(convertColor('hex', '#RGBA').ok).toBe(false);
    expect(convertColor('rgb', 'rgba(1,2,3,0.5)').ok).toBe(false);
    expect(convertColor('hsl', 'hsla(1,2%,3%,0.5)').ok).toBe(false);
    expect(convertColor('hex', '').ok).toBe(false);
  });

  it('round-trips RGB through HSL within one channel', () => {
    const result = convertColor('rgb', '49, 87, 213');
    expect(result.ok).toBe(true);
    if (result.ok) {
      const back = roundTripRgb(result.value.rgb);
      expect(Math.abs(back.r - 49)).toBeLessThanOrEqual(1);
      expect(Math.abs(back.g - 87)).toBeLessThanOrEqual(1);
      expect(Math.abs(back.b - 213)).toBeLessThanOrEqual(1);
    }
  });

  it('converts black and white correctly', () => {
    const white = convertColor('hex', '#FFFFFF');
    const black = convertColor('hex', '#000000');
    expect(white.ok && white.value.hslText).toBe('hsl(0, 0%, 100%)');
    expect(black.ok && black.value.hslText).toBe('hsl(0, 0%, 0%)');
  });
});
