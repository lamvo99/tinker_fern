/** JSON ↔ CSV conversion with RFC 4180 quoting and explicit options. */

export type Delimiter = ',' | ';' | '\t' | '|';
export type ArrayMode = 'join' | 'json';

export interface JsonToCsvOptions {
  delimiter: Delimiter;
  newline: '\n' | '\r\n';
  bom: boolean;
  flatten: boolean;
  maxDepth: number;
  arrays: ArrayMode;
  protectFormulas: boolean;
}

export interface CsvToJsonOptions {
  delimiter: Delimiter | 'auto';
  header: boolean;
  trim: boolean;
  inferTypes: boolean;
  pretty: boolean;
}

export type ConversionResult =
  | { ok: true; output: string; rows: number; columns: number }
  | { ok: false; error: string };

const DEFAULT_JSON_TO_CSV: JsonToCsvOptions = {
  delimiter: ',',
  newline: '\n',
  bom: false,
  flatten: true,
  maxDepth: 3,
  arrays: 'join',
  protectFormulas: false,
};

const DEFAULT_CSV_TO_JSON: CsvToJsonOptions = {
  delimiter: 'auto',
  header: true,
  trim: true,
  inferTypes: false,
  pretty: true,
};

function quoteCell(value: string, delimiter: string): string {
  if (value.includes(delimiter) || value.includes('"') || /[\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function cellValue(value: unknown, options: JsonToCsvOptions): string {
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) return options.arrays === 'join' ? value.map(String).join(';') : JSON.stringify(value);
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function flattenRow(
  value: Record<string, unknown>,
  prefix: string,
  depth: number,
  options: JsonToCsvOptions,
  output: Record<string, unknown>,
): void {
  for (const [key, entry] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (options.flatten && depth < options.maxDepth && entry && typeof entry === 'object' && !Array.isArray(entry)) {
      flattenRow(entry as Record<string, unknown>, path, depth + 1, options, output);
    } else {
      output[path] = entry;
    }
  }
}

export function jsonToCsv(input: string, overrides: Partial<JsonToCsvOptions> = {}): ConversionResult {
  const options = { ...DEFAULT_JSON_TO_CSV, ...overrides };
  if (!input.trim()) return { ok: false, error: 'Paste JSON to convert.' };
  let parsed: unknown;
  try {
    parsed = JSON.parse(input);
  } catch (error) {
    return { ok: false, error: error instanceof Error ? `Invalid JSON: ${error.message}` : 'Invalid JSON.' };
  }
  const rows = Array.isArray(parsed) ? parsed : [parsed];
  if (rows.length === 0) return { ok: false, error: 'The JSON array is empty.' };
  if (!rows.every((row) => row && typeof row === 'object' && !Array.isArray(row))) {
    return { ok: false, error: 'JSON to CSV needs an array of objects (or one object).' };
  }

  const flattened = rows.map((row) => {
    const output: Record<string, unknown> = {};
    flattenRow(row as Record<string, unknown>, '', 0, options, output);
    return output;
  });
  const headers: string[] = [];
  for (const row of flattened) {
    for (const key of Object.keys(row)) if (!headers.includes(key)) headers.push(key);
  }
  const lines = [headers.map((header) => quoteCell(header, options.delimiter)).join(options.delimiter)];
  for (const row of flattened) {
    lines.push(
      headers
        .map((header) => {
          let value = cellValue(row[header], options);
          if (options.protectFormulas && /^[=+\-@]/.test(value)) value = `'${value}`;
          return quoteCell(value, options.delimiter);
        })
        .join(options.delimiter),
    );
  }
  const bom = options.bom ? '\uFEFF' : '';
  return {
    ok: true,
    output: `${bom}${lines.join(options.newline)}`,
    rows: flattened.length,
    columns: headers.length,
  };
}

export function detectDelimiter(text: string): Delimiter {
  const firstLine = text.split(/\r?\n/)[0] ?? '';
  const candidates: Delimiter[] = [',', ';', '\t', '|'];
  return candidates.reduce((best, candidate) => {
    const count = (firstLine.match(new RegExp(candidate === '\t' ? '\\t' : `\\${candidate}`, 'g')) ?? []).length;
    return count > (firstLine.match(new RegExp(best === '\t' ? '\\t' : `\\${best}`, 'g')) ?? []).length
      ? candidate
      : best;
  }, ',' as Delimiter);
}

export function parseCsv(text: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const input = text.replace(/^\uFEFF/, '');
  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    if (quoted) {
      if (char === '"' && input[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"' && cell.length === 0) {
      quoted = true;
    } else if (char === delimiter) {
      row.push(cell);
      cell = '';
    } else if (char === '\n') {
      row.push(cell.replace(/\r$/, ''));
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.replace(/\r$/, ''));
    rows.push(row);
  }
  return rows;
}

function inferValue(value: string): string | number | boolean | null {
  const trimmed = value.trim();
  if (trimmed === '') return '';
  if (trimmed === 'null') return null;
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(trimmed) && Number.isFinite(Number(trimmed))) return Number(trimmed);
  return value;
}

export function csvToJson(input: string, overrides: Partial<CsvToJsonOptions> = {}): ConversionResult {
  const options = { ...DEFAULT_CSV_TO_JSON, ...overrides };
  if (!input.trim()) return { ok: false, error: 'Paste CSV to convert.' };
  const delimiter = options.delimiter === 'auto' ? detectDelimiter(input) : options.delimiter;
  const rows = parseCsv(input, delimiter).filter((row) => row.some((cell) => cell.trim().length > 0));
  if (rows.length === 0) return { ok: false, error: 'No CSV rows were found.' };

  const process = (value: string): string | number | boolean | null => {
    const adjusted = options.trim ? value.trim() : value;
    return options.inferTypes ? inferValue(adjusted) : adjusted;
  };

  let result: unknown;
  if (options.header) {
    const headers = (rows[0] ?? []).map((header) => header.trim());
    if (headers.some((header) => !header)) return { ok: false, error: 'Header row contains an empty column name.' };
    result = rows.slice(1).map((row) => {
      const object: Record<string, unknown> = {};
      for (let index = 0; index < headers.length; index += 1) object[headers[index] ?? ''] = process(row[index] ?? '');
      return object;
    });
  } else {
    result = rows.map((row) => row.map(process));
  }

  const output = options.pretty ? JSON.stringify(result, null, 2) : JSON.stringify(result);
  const columns = Math.max(...rows.map((row) => row.length));
  return { ok: true, output, rows: options.header ? rows.length - 1 : rows.length, columns };
}

export function conversionOptions() {
  return { jsonToCsv: DEFAULT_JSON_TO_CSV, csvToJson: DEFAULT_CSV_TO_JSON };
}
