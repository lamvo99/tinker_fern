import { describe, expect, it } from 'vitest';
import {
  addToDate,
  differenceBetween,
  formatDateHuman,
  parseDate,
  toIso,
  todayIso,
  type DateAddition,
  type DateDifference,
} from '../../src/tools/date/logic';

function diff(start: string, end: string): DateDifference {
  const result = differenceBetween(start, end);
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

function add(base: string, amount: number, unit: 'days' | 'weeks' | 'months', direction: 1 | -1 = 1): DateAddition {
  const result = addToDate(base, amount, unit, direction);
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

describe('date calculator', () => {
  it('validates real calendar dates and leap years', () => {
    expect(parseDate('2024-02-29').ok).toBe(true);
    expect(parseDate('2023-02-29').ok).toBe(false);
    expect(parseDate('2026-04-31').ok).toBe(false);
    expect(parseDate('2026-13-01').ok).toBe(false);
    expect(parseDate('2026-1-1').ok).toBe(false);
    expect(parseDate('not-a-date').ok).toBe(false);
    expect(parseDate('0000-01-01').ok).toBe(false);
  });

  it('returns zero for the same date', () => {
    const result = diff('2026-12-01', '2026-12-01');
    expect(result.absoluteDays).toBe(0);
    expect(result.inclusiveDays).toBe(1);
    expect(result.direction).toBe('same');
  });

  it('returns one day between adjacent dates', () => {
    const result = diff('2026-12-01', '2026-12-02');
    expect(result.absoluteDays).toBe(1);
    expect(result.weeks).toBe(0);
    expect(result.remainderDays).toBe(1);
  });

  it('counts a full non-leap year as 364 days exclusive', () => {
    expect(diff('2026-01-01', '2026-12-31').absoluteDays).toBe(364);
    expect(diff('2028-02-28', '2028-02-29').absoluteDays).toBe(1);
  });

  it('handles reversed dates with signed direction', () => {
    const result = diff('2026-12-10', '2026-12-01');
    expect(result.absoluteDays).toBe(9);
    expect(result.signedDays).toBe(-9);
    expect(result.direction).toBe('before');
  });

  it('does not shift across DST boundaries', () => {
    // US DST starts 2026-03-08 and ends 2026-11-01; date-only math must stay exact.
    expect(diff('2026-03-07', '2026-03-09').absoluteDays).toBe(2);
    expect(diff('2026-10-31', '2026-11-02').absoluteDays).toBe(2);
  });

  it('computes weeks and remainder days', () => {
    const result = diff('2026-01-01', '2026-01-31');
    expect(result.absoluteDays).toBe(30);
    expect(result.weeks).toBe(4);
    expect(result.remainderDays).toBe(2);
  });

  it('clamps month addition to the last valid day', () => {
    const result = add('2026-01-31', 1, 'months');
    expect(result.iso).toBe('2026-02-28');
    expect(result.clamped).toBe(true);
    expect(add('2024-01-31', 1, 'months').iso).toBe('2024-02-29');
  });

  it('adds and subtracts days and weeks', () => {
    expect(add('2026-12-01', 30, 'days').iso).toBe('2026-12-31');
    expect(add('2026-12-31', 1, 'days').iso).toBe('2027-01-01');
    expect(add('2026-12-01', 2, 'weeks').iso).toBe('2026-12-15');
    expect(add('2026-12-01', 1, 'days', -1).iso).toBe('2026-11-30');
    expect(add('2024-02-29', 12, 'months').iso).toBe('2025-02-28');
  });

  it('rejects invalid durations and out-of-range results', () => {
    expect(addToDate('2026-12-01', 1.5, 'days').ok).toBe(false);
    expect(addToDate('2026-12-01', Number.NaN, 'days').ok).toBe(false);
    expect(addToDate('9999-12-31', 1, 'days').ok).toBe(false);
    expect(addToDate('2026-12-01', 1_000_001, 'days').ok).toBe(false);
  });

  it('formats dates without timezone drift', () => {
    const parts = parseDate('2026-12-01');
    expect(parts.ok).toBe(true);
    if (parts.ok) {
      expect(formatDateHuman(parts.value)).toBe('December 1, 2026');
      expect(toIso(parts.value)).toBe('2026-12-01');
    }
    expect(todayIso(new Date(Date.UTC(2026, 11, 1, 23, 30)))).toBe('2026-12-01');
  });
});
