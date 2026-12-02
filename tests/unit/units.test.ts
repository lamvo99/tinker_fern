import { describe, expect, it } from 'vitest';
import {
  UNIT_CATEGORIES,
  convertUnit,
  defaultUnits,
  formatValue,
  getUnitCategory,
  parseValue,
} from '../../src/tools/units/logic';

function value(raw: string, category: string, from: string, to: string): number {
  const result = convertUnit(raw, category, from, to);
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

describe('unit converter', () => {
  it('converts known length values', () => {
    expect(value('1', 'length', 'km', 'm')).toBeCloseTo(1000, 10);
    expect(value('1', 'length', 'mi', 'km')).toBeCloseTo(1.609344, 10);
    expect(value('12', 'length', 'in', 'ft')).toBeCloseTo(1, 10);
    expect(value('1', 'length', 'in', 'cm')).toBeCloseTo(2.54, 10);
    expect(value('1', 'length', 'nmi', 'm')).toBeCloseTo(1852, 10);
  });

  it('converts known mass values', () => {
    expect(value('1', 'mass', 'kg', 'g')).toBeCloseTo(1000, 10);
    expect(value('1', 'mass', 'kg', 'lb')).toBeCloseTo(2.2046226218, 8);
    expect(value('16', 'mass', 'oz', 'lb')).toBeCloseTo(1, 8);
  });

  it('converts temperatures with affine formulas', () => {
    expect(value('0', 'temperature', 'c', 'f')).toBeCloseTo(32, 10);
    expect(value('100', 'temperature', 'c', 'f')).toBeCloseTo(212, 10);
    expect(value('32', 'temperature', 'f', 'c')).toBeCloseTo(0, 10);
    expect(value('0', 'temperature', 'c', 'k')).toBeCloseTo(273.15, 10);
    expect(value('273.15', 'temperature', 'k', 'c')).toBeCloseTo(0, 10);
    expect(value('-40', 'temperature', 'c', 'f')).toBeCloseTo(-40, 10);
  });

  it('rejects values below absolute zero', () => {
    expect(convertUnit('-274', 'temperature', 'c', 'f').ok).toBe(false);
    expect(convertUnit('-460', 'temperature', 'f', 'c').ok).toBe(false);
    expect(convertUnit('-1', 'temperature', 'k', 'c').ok).toBe(false);
    expect(convertUnit('-273.15', 'temperature', 'c', 'k').ok).toBe(true);
  });

  it('distinguishes decimal and binary data units', () => {
    expect(value('1', 'data', 'mb', 'kb')).toBeCloseTo(1000, 8);
    expect(value('1', 'data', 'mib', 'kib')).toBeCloseTo(1024, 8);
    expect(value('1', 'data', 'gb', 'gib')).toBeCloseTo(0.9313225746, 8);
    expect(value('8', 'data', 'bit', 'b')).toBeCloseTo(1, 10);
  });

  it('converts area, volume and speed', () => {
    expect(value('1', 'area', 'ha', 'm2')).toBeCloseTo(10000, 8);
    expect(value('1', 'area', 'acre', 'm2')).toBeCloseTo(4046.8564224, 6);
    expect(value('1', 'volume', 'l', 'ml')).toBeCloseTo(1000, 8);
    expect(value('1', 'volume', 'gal', 'l')).toBeCloseTo(3.785411784, 9);
    expect(value('100', 'speed', 'kph', 'mps')).toBeCloseTo(27.77777778, 6);
    expect(value('1', 'speed', 'mph', 'mps')).toBeCloseTo(0.44704, 10);
  });

  it('swap then convert returns the original value within tolerance', () => {
    const converted = value('123.45', 'length', 'mi', 'km');
    const back = value(String(converted), 'length', 'km', 'mi');
    expect(back).toBeCloseTo(123.45, 8);
  });

  it('handles zero and negative values where valid', () => {
    expect(value('0', 'mass', 'kg', 'lb')).toBe(0);
    expect(value('-5', 'temperature', 'c', 'f')).toBeCloseTo(23, 10);
  });

  it('rejects invalid input and unknown units', () => {
    expect(convertUnit('abc', 'length', 'm', 'km').ok).toBe(false);
    expect(convertUnit('1,5', 'length', 'm', 'km').ok).toBe(false);
    expect(convertUnit('', 'length', 'm', 'km').ok).toBe(false);
    expect(convertUnit('1', 'nope', 'm', 'km').ok).toBe(false);
    expect(convertUnit('1', 'length', 'm', 'nope').ok).toBe(false);
    expect(parseValue('1e309').ok).toBe(false);
  });

  it('formats large and small values sensibly', () => {
    expect(formatValue(1000)).toBe('1000');
    expect(formatValue(0.000001)).toBe('0.000001');
    expect(formatValue(0)).toBe('0');
    expect(formatValue(1e20)).toContain('e+');
  });

  it('provides valid default units for every category', () => {
    for (const category of UNIT_CATEGORIES) {
      const [from, to] = defaultUnits(category.id);
      expect(category.units.some((unit) => unit.id === from)).toBe(true);
      expect(category.units.some((unit) => unit.id === to)).toBe(true);
      expect(getUnitCategory(category.id)).toBe(category);
    }
  });
});
