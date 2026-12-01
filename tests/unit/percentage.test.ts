import { describe, expect, it } from 'vitest';
import {
  computePercentage,
  formatNumber,
  parseNumericInput,
  percentChange,
  percentOf,
  whatPercent,
} from '../../src/tools/percentage/logic';

describe('percentage calculator', () => {
  it('computes X% of Y', () => {
    expect(percentOf(15, 200)).toBe(30);
    const result = computePercentage({ mode: 'of', first: '15', second: '200' });
    expect(result.ok && result.value.formatted).toBe('30');
    expect(result.ok && result.value.formula).toContain('15% × 200');
  });

  it('computes what percent X is of Y', () => {
    expect(whatPercent(30, 200)).toBe(15);
    const result = computePercentage({ mode: 'share', first: '30', second: '200' });
    expect(result.ok && result.value.formatted).toBe('15%');
  });

  it('computes signed percentage change', () => {
    expect(percentChange(100, 120)).toBeCloseTo(20, 10);
    expect(percentChange(120, 100)).toBeCloseTo(-16.6666667, 6);
    const up = computePercentage({ mode: 'change', first: '100', second: '120' });
    const down = computePercentage({ mode: 'change', first: '120', second: '100' });
    expect(up.ok && up.value.formatted).toBe('20%');
    expect(down.ok && down.value.formatted).toBe('-16.666667%');
    expect(up.ok && up.value.formula).toContain('increase');
    expect(down.ok && down.value.formula).toContain('decrease');
  });

  it('handles zero denominators explicitly', () => {
    const share = computePercentage({ mode: 'share', first: '5', second: '0' });
    const change = computePercentage({ mode: 'change', first: '0', second: '5' });
    expect(share.ok).toBe(false);
    expect(change.ok).toBe(false);
    if (!share.ok) expect(share.error).toContain('Undefined');
    if (!change.ok) expect(change.error).toContain('Undefined');
  });

  it('supports decimals and negative values', () => {
    expect(percentOf(12.5, 0.4)).toBeCloseTo(0.05, 10);
    expect(percentChange(-100, -50)).toBeCloseTo(50, 10);
    const negative = computePercentage({ mode: 'of', first: '-10', second: '50' });
    expect(negative.ok && negative.value.formatted).toBe('-5');
  });

  it('rejects NaN, Infinity, commas and empty values', () => {
    expect(parseNumericInput('NaN').ok).toBe(false);
    expect(parseNumericInput('Infinity').ok).toBe(false);
    expect(parseNumericInput('1,5').ok).toBe(false);
    expect(parseNumericInput('abc').ok).toBe(false);
    expect(parseNumericInput('').ok).toBe(false);
    expect(parseNumericInput('1e308').ok).toBe(true);
    expect(parseNumericInput('1e309').ok).toBe(false);
  });

  it('formats numbers to at most six decimals and trims zeros', () => {
    expect(formatNumber(1 / 3)).toBe('0.333333');
    expect(formatNumber(2)).toBe('2');
    expect(formatNumber(2.5)).toBe('2.5');
    expect(formatNumber(-0)).toBe('0');
    expect(formatNumber(Number.POSITIVE_INFINITY)).toBe('—');
  });
});
