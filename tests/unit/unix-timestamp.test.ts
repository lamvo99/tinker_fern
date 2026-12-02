import { describe, expect, it } from 'vitest';
import {
  availableTimeZones,
  describeEpoch,
  detectUnit,
  parseEpoch,
  zonedDateTimeToEpoch,
} from '../../src/tools/unix-timestamp/logic';

describe('unix timestamp converter', () => {
  it('detects common unit lengths', () => {
    expect(detectUnit('1700000000')).toBe('s');
    expect(detectUnit('1700000000000')).toBe('ms');
    expect(detectUnit('1700000000000000')).toBe('us');
    expect(detectUnit('1700000000000000000')).toBe('ns');
  });

  it('converts epoch zero', () => {
    const result = parseEpoch('0');
    expect(result).toEqual({ ok: true, value: 0 });
    if (result.ok) expect(describeEpoch(result.value, 'UTC').iso).toBe('1970-01-01T00:00:00.000Z');
  });

  it('converts seconds and milliseconds to the same instant', () => {
    const seconds = parseEpoch('1700000000');
    const milliseconds = parseEpoch('1700000000000');
    expect(seconds).toEqual(milliseconds);
    if (seconds.ok) expect(describeEpoch(seconds.value, 'UTC').iso).toBe('2023-11-14T22:13:20.000Z');
  });

  it('handles the 2038 boundary and negative timestamps', () => {
    const max = parseEpoch('2147483647');
    if (max.ok) expect(describeEpoch(max.value, 'UTC').iso).toBe('2038-01-19T03:14:07.000Z');
    const negative = parseEpoch('-1');
    if (negative.ok) expect(describeEpoch(negative.value, 'UTC').iso).toBe('1969-12-31T23:59:59.000Z');
  });

  it('formats Asia/Ho_Chi_Minh with the correct offset', () => {
    const parsed = parseEpoch('1700000000');
    if (!parsed.ok) throw new Error('parse failed');
    const details = describeEpoch(parsed.value, 'Asia/Ho_Chi_Minh');
    expect(details.zoned).toBe('2023-11-15 05:13:20 UTC+7');
    expect(details.offset).toBe('UTC+7');
  });

  it('converts zoned wall time back to epoch', () => {
    expect(zonedDateTimeToEpoch('2023-11-14T22:13:20', 'UTC')).toEqual({ ok: true, value: 1700000000000 });
    expect(zonedDateTimeToEpoch('2023-11-15T05:13:20', 'Asia/Ho_Chi_Minh')).toEqual({
      ok: true,
      value: 1700000000000,
    });
  });

  it('rejects invalid input and out-of-range years', () => {
    expect(parseEpoch('abc').ok).toBe(false);
    expect(parseEpoch('').ok).toBe(false);
    expect(parseEpoch('999999999999999999999').ok).toBe(false);
    expect(zonedDateTimeToEpoch('not-a-date', 'UTC').ok).toBe(false);
  });

  it('computes calendar details', () => {
    const parsed = parseEpoch('1700000000');
    if (!parsed.ok) throw new Error('parse failed');
    const details = describeEpoch(parsed.value, 'UTC');
    expect(details.weekday).toBe('Tuesday');
    expect(details.dayOfYear).toBe(318);
    expect(details.isoWeek).toBe(46);
  });

  it('provides a time-zone list', () => {
    expect(availableTimeZones()).toContain('UTC');
  });
});
