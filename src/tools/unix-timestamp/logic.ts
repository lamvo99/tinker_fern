/** Unix timestamp conversion with explicit unit and IANA time zone support. */

export type EpochUnit = 's' | 'ms' | 'us' | 'ns';

export interface EpochDetails {
  epochSeconds: number;
  epochMilliseconds: number;
  iso: string;
  local: string;
  zoned: string;
  offset: string;
  relative: string;
  weekday: string;
  dayOfYear: number;
  isoWeek: number;
  timeZone: string;
}

export type EpochResult = { ok: true; value: number } | { ok: false; error: string };

export function detectUnit(raw: string): EpochUnit {
  const digits = raw.trim().replace(/^[+-]/, '').replace(/\D/g, '');
  if (digits.length >= 19) return 'ns';
  if (digits.length >= 16) return 'us';
  if (digits.length >= 13) return 'ms';
  return 's';
}

const UNIT_TO_MILLISECONDS: Record<EpochUnit, number> = { s: 1000, ms: 1, us: 0.001, ns: 0.000001 };

export function parseEpoch(raw: string, unit?: EpochUnit): EpochResult {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: 'Enter a timestamp.' };
  if (!/^[+-]?\d+$/.test(trimmed)) return { ok: false, error: 'Timestamps must contain digits only.' };
  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric)) return { ok: false, error: 'That timestamp is too large.' };
  const resolved = unit ?? detectUnit(trimmed);
  const milliseconds = numeric * UNIT_TO_MILLISECONDS[resolved];
  const date = new Date(milliseconds);
  if (Number.isNaN(date.getTime())) return { ok: false, error: 'That timestamp is outside the supported date range.' };
  if (date.getUTCFullYear() > 9999 || date.getUTCFullYear() < 1) {
    return { ok: false, error: 'Year must be between 1 and 9999.' };
  }
  return { ok: true, value: milliseconds };
}

function isoWeek(date: Date): number {
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNumber = (target.getUTCDay() + 6) % 7;
  target.setUTCDate(target.getUTCDate() - dayNumber + 3);
  const firstThursday = new Date(Date.UTC(target.getUTCFullYear(), 0, 4));
  const firstDay = (firstThursday.getUTCDay() + 6) % 7;
  firstThursday.setUTCDate(firstThursday.getUTCDate() - firstDay + 3);
  return 1 + Math.round((target.getTime() - firstThursday.getTime()) / (7 * 86400000));
}

function relativeLabel(milliseconds: number, now = Date.now()): string {
  const seconds = Math.round((milliseconds - now) / 1000);
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
    ['second', 1],
  ];
  for (const [unit, secondsPerUnit] of units) {
    if (Math.abs(seconds) >= secondsPerUnit || unit === 'second') {
      return formatter.format(Math.round(seconds / secondsPerUnit), unit);
    }
  }
  return 'now';
}

export function describeEpoch(milliseconds: number, timeZone: string): EpochDetails {
  const date = new Date(milliseconds);
  const zone = timeZone || 'UTC';
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'shortOffset',
  }).formatToParts(date);
  const get = (type: string): string => parts.find((part) => part.type === type)?.value ?? '';
  const offset = get('timeZoneName').replace('GMT', 'UTC') || 'UTC';
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone: zone, weekday: 'long' }).format(date);
  const dayOfYear = Math.floor(
    (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - Date.UTC(date.getUTCFullYear(), 0, 0)) /
      86_400_000,
  );

  return {
    epochSeconds: Math.floor(milliseconds / 1000),
    epochMilliseconds: Math.floor(milliseconds),
    iso: date.toISOString(),
    local: date.toLocaleString(),
    zoned: `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}:${get('second')} ${offset}`,
    offset,
    relative: relativeLabel(milliseconds),
    weekday,
    dayOfYear,
    isoWeek: isoWeek(date),
    timeZone: zone,
  };
}

/** Converts a wall-clock ISO-like value in an IANA zone to epoch milliseconds. */
export function zonedDateTimeToEpoch(localValue: string, timeZone: string): EpochResult {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(localValue);
  if (!match) return { ok: false, error: 'Enter a valid date and time.' };
  const [, year, month, day, hour, minute, second = '00'] = match;
  const wall = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
  if (Number.isNaN(wall)) return { ok: false, error: 'Enter a valid date and time.' };

  let guess = wall;
  for (let iteration = 0; iteration < 3; iteration += 1) {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timeZone || 'UTC',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date(guess));
    const get = (type: string): number => Number(parts.find((part) => part.type === type)?.value ?? 0);
    const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
    guess += wall - asUtc;
  }
  if (Number.isNaN(guess)) return { ok: false, error: 'That date/time could not be converted.' };
  return { ok: true, value: guess };
}

export function availableTimeZones(): string[] {
  const intl = Intl as typeof Intl & { supportedValuesOf?: (key: string) => string[] };
  const values = intl.supportedValuesOf?.('timeZone') ?? [];
  const required = ['UTC', 'Asia/Ho_Chi_Minh', 'Asia/Tokyo', 'Europe/London', 'America/New_York'];
  const list = values.length > 0 ? values : [];
  for (const zone of required) if (!list.includes(zone)) list.push(zone);
  return list;
}

export function copyTextFor(details: EpochDetails): string {
  return `${details.epochSeconds} s | ${details.epochMilliseconds} ms | ${details.iso} | ${details.timeZone} ${details.offset}`;
}
