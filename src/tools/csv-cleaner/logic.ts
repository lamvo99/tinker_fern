/** Local CSV cleaning: trim whitespace, drop empties/duplicates and normalize unambiguous dates. */
import { detectDelimiter, parseCsv, type Delimiter } from '../../lib/json-csv';

export interface CsvCleanOptions {
  delimiter: Delimiter | 'auto';
  trim: boolean;
  collapseSpaces: boolean;
  removeEmptyRows: boolean;
  removeDuplicateRows: boolean;
  removeEmptyColumns: boolean;
  normalizeDates: boolean;
  bom: boolean;
}

export interface CsvCleanStats {
  rowsIn: number;
  rowsOut: number;
  duplicatesRemoved: number;
  emptyRowsRemoved: number;
  emptyColumnsRemoved: number;
  datesNormalized: number;
  columns: number;
}

export type CsvCleanResult =
  | { ok: true; output: string; stats: CsvCleanStats }
  | { ok: false; error: string };

export const DEFAULT_CSV_CLEAN_OPTIONS: CsvCleanOptions = {
  delimiter: 'auto',
  trim: true,
  collapseSpaces: true,
  removeEmptyRows: true,
  removeDuplicateRows: true,
  removeEmptyColumns: true,
  normalizeDates: true,
  bom: false,
};

export function quoteCsvCell(value: string, delimiter: string): string {
  if (value.includes(delimiter) || value.includes('"') || /[\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function validYmd(year: number, month: number, day: number): boolean {
  if (year < 1000 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function isoDate(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/**
 * Normalize unambiguous date strings to YYYY-MM-DD.
 * - YYYY-MM-DD, YYYY/MM/DD and YYYY.MM.DD are normalized to YYYY-MM-DD.
 * - DD/MM/YYYY or DD-MM-YYYY is normalized when the first number is > 12.
 * - MM/DD/YYYY or MM-DD-YYYY is normalized when the second number is > 12.
 * - Ambiguous day/month orders and values with times are left untouched.
 */
export function normalizeDateCell(value: string): { value: string; changed: boolean } {
  const trimmed = value.trim();
  let match = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(trimmed);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (!validYmd(year, month, day)) return { value, changed: false };
    const normalized = isoDate(year, month, day);
    return { value: normalized, changed: normalized !== value };
  }
  match = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/.exec(trimmed);
  if (!match) return { value, changed: false };
  const first = Number(match[1]);
  const second = Number(match[2]);
  const year = Number(match[3]);
  let day: number;
  let month: number;
  if (first > 12 && second <= 12) {
    day = first;
    month = second;
  } else if (second > 12 && first <= 12) {
    month = first;
    day = second;
  } else {
    return { value, changed: false };
  }
  if (!validYmd(year, month, day)) return { value, changed: false };
  const normalized = isoDate(year, month, day);
  return { value: normalized, changed: normalized !== value };
}

function cleanCell(value: string, options: CsvCleanOptions, counts: { dates: number }): string {
  let cell = value;
  if (options.trim) cell = cell.trim();
  if (options.collapseSpaces) cell = cell.replace(/[ \t]+/g, ' ').trim();
  if (options.normalizeDates && cell) {
    const normalized = normalizeDateCell(cell);
    if (normalized.changed) {
      counts.dates += 1;
      cell = normalized.value;
    }
  }
  return cell;
}

export function cleanCsv(input: string, overrides: Partial<CsvCleanOptions> = {}): CsvCleanResult {
  const options = { ...DEFAULT_CSV_CLEAN_OPTIONS, ...overrides };
  if (!input.trim()) return { ok: false, error: 'Paste CSV or load a .csv file to clean.' };
  const delimiter = options.delimiter === 'auto' ? detectDelimiter(input) : options.delimiter;

  const rawRows = parseCsv(input, delimiter);
  const rowsIn = rawRows.length;
  if (rowsIn === 0) return { ok: false, error: 'No CSV rows were found.' };

  const counts = { dates: 0 };
  let rows = rawRows.map((row) => row.map((cell) => cleanCell(cell, options, counts)));

  let emptyRowsRemoved = 0;
  if (options.collapseSpaces) {
    rows = rows.map((row) => row.map((cell) => cell.replace(/[ \t]+/g, ' ').trim()));
  }
  if (options.removeEmptyRows) {
    const filtered = rows.filter((row) => row.some((cell) => cell.trim().length > 0));
    emptyRowsRemoved = rows.length - filtered.length;
    rows = filtered;
  }
  if (rows.length === 0) return { ok: false, error: 'The CSV has no non-empty rows after cleaning.' };

  let columns = Math.max(...rows.map((row) => row.length));
  if (options.removeEmptyColumns) {
    const keep: number[] = [];
    for (let column = 0; column < columns; column += 1) {
      if (rows.some((row) => (row[column] ?? '').trim().length > 0)) keep.push(column);
    }
    if (keep.length === 0) return { ok: false, error: 'The CSV has no populated columns after cleaning.' };
    const emptyColumnsRemoved = columns - keep.length;
    rows = rows.map((row) => keep.map((index) => row[index] ?? ''));
    columns = keep.length;
    let duplicatesRemoved = 0;
    if (options.removeDuplicateRows) {
      const seen = new Set<string>();
      const unique: string[][] = [];
      for (const row of rows) {
        const key = row.join('\u0000');
        if (seen.has(key)) {
          duplicatesRemoved += 1;
          continue;
        }
        seen.add(key);
        unique.push(row);
      }
      rows = unique;
    } else {
      rows = rows.map((row) => (row.length === columns ? row : [...row, ...Array(columns - row.length).fill('')]));
    }
    return format(rows, columns, delimiter, options.bom, {
      rowsIn,
      duplicatesRemoved,
      emptyRowsRemoved,
      emptyColumnsRemoved,
      datesNormalized: counts.dates,
    });
  }

  rows = rows.map((row) => (row.length === columns ? row : [...row, ...Array(columns - row.length).fill('')]));
  let duplicatesRemoved = 0;
  if (options.removeDuplicateRows) {
    const seen = new Set<string>();
    const unique: string[][] = [];
    for (const row of rows) {
      const key = row.join('\u0000');
      if (seen.has(key)) {
        duplicatesRemoved += 1;
        continue;
      }
      seen.add(key);
      unique.push(row);
    }
    rows = unique;
  }
  return format(rows, columns, delimiter, options.bom, {
    rowsIn,
    duplicatesRemoved,
    emptyRowsRemoved,
    emptyColumnsRemoved: 0,
    datesNormalized: counts.dates,
  });
}

function format(
  rows: string[][],
  columns: number,
  delimiter: Delimiter,
  bom: boolean,
  stats: Omit<CsvCleanStats, 'rowsOut' | 'columns'>,
): CsvCleanResult {
  const output = rows.map((row) => row.map((cell) => quoteCsvCell(cell, delimiter)).join(delimiter)).join('\n');
  return {
    ok: true,
    output: `${bom ? '\uFEFF' : ''}${output}`,
    stats: { ...stats, rowsOut: rows.length, columns },
  };
}
