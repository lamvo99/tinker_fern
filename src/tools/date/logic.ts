/** Timezone-independent calendar date math (UTC parts, date-only). */

export interface DateParts {
  year: number;
  month: number;
  day: number;
}

export type DateResult<T> = { ok: true; value: T } | { ok: false; error: string };

const ISO_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAY_MS = 86_400_000;

export function parseDate(value: string): DateResult<DateParts> {
  const match = ISO_PATTERN.exec(value.trim());
  if (!match) return { ok: false, error: 'Enter a valid date in YYYY-MM-DD format.' };
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || year > 9999) return { ok: false, error: 'Year must be between 1 and 9999.' };
  if (month < 1 || month > 12) return { ok: false, error: 'Month must be between 1 and 12.' };
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (day < 1 || day > daysInMonth) return { ok: false, error: `${value} is not a real calendar date.` };
  return { ok: true, value: { year, month, day } };
}

export function toUtcDate(parts: DateParts): Date {
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
}

export function toIso(parts: DateParts): string {
  return `${String(parts.year).padStart(4, '0')}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`;
}

export function formatDateHuman(parts: DateParts): string {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(toUtcDate(parts));
}

export interface DateDifference {
  absoluteDays: number;
  signedDays: number;
  weeks: number;
  remainderDays: number;
  inclusiveDays: number;
  direction: 'same' | 'after' | 'before';
}

export function differenceBetween(startValue: string, endValue: string): DateResult<DateDifference> {
  const start = parseDate(startValue);
  if (!start.ok) return start;
  const end = parseDate(endValue);
  if (!end.ok) return end;

  const startMs = toUtcDate(start.value).getTime();
  const endMs = toUtcDate(end.value).getTime();
  const signedDays = Math.round((endMs - startMs) / DAY_MS);
  const absoluteDays = Math.abs(signedDays);
  return {
    ok: true,
    value: {
      absoluteDays,
      signedDays,
      weeks: Math.floor(absoluteDays / 7),
      remainderDays: absoluteDays % 7,
      inclusiveDays: absoluteDays + 1,
      direction: signedDays === 0 ? 'same' : signedDays > 0 ? 'after' : 'before',
    },
  };
}

export type DurationUnit = 'days' | 'weeks' | 'months';

export interface DateAddition {
  iso: string;
  human: string;
  clamped: boolean;
  originalDay: number;
  finalDay: number;
}

export function addToDate(
  baseValue: string,
  amount: number,
  unit: DurationUnit,
  direction: 1 | -1 = 1,
): DateResult<DateAddition> {
  const base = parseDate(baseValue);
  if (!base.ok) return base;
  if (!Number.isFinite(amount) || !Number.isInteger(amount)) {
    return { ok: false, error: 'Enter a whole number to add or subtract.' };
  }
  if (Math.abs(amount) > 1_000_000) return { ok: false, error: 'Amount is too large.' };

  const delta = amount * direction;

  if (unit === 'days' || unit === 'weeks') {
    const days = unit === 'weeks' ? delta * 7 : delta;
    const target = new Date(toUtcDate(base.value).getTime() + days * DAY_MS);
    if (target.getUTCFullYear() < 1 || target.getUTCFullYear() > 9999) {
      return { ok: false, error: 'The result falls outside the supported year range.' };
    }
    const parts: DateParts = {
      year: target.getUTCFullYear(),
      month: target.getUTCMonth() + 1,
      day: target.getUTCDate(),
    };
    return {
      ok: true,
      value: {
        iso: toIso(parts),
        human: formatDateHuman(parts),
        clamped: false,
        originalDay: base.value.day,
        finalDay: parts.day,
      },
    };
  }

  const totalMonths = base.value.year * 12 + (base.value.month - 1) + delta;
  const year = Math.floor(totalMonths / 12);
  const monthIndex = ((totalMonths % 12) + 12) % 12;
  if (year < 1 || year > 9999) return { ok: false, error: 'The result falls outside the supported year range.' };
  const lastDay = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const day = Math.min(base.value.day, lastDay);
  const parts: DateParts = { year, month: monthIndex + 1, day };
  return {
    ok: true,
    value: {
      iso: toIso(parts),
      human: formatDateHuman(parts),
      clamped: day !== base.value.day,
      originalDay: base.value.day,
      finalDay: day,
    },
  };
}

export function todayIso(now: Date = new Date()): string {
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(now.getUTCDate()).padStart(2, '0')}`;
}
