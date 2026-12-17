/** Pure JSON formatting/validation logic. */

export type IndentOption = '2' | '4' | 'tab';

export interface JsonErrorLocation {
  message: string;
  line: number | null;
  column: number | null;
  position: number | null;
}

export type JsonResult =
  | { ok: true; output: string; valueType: string; bytes: number }
  | { ok: false; error: JsonErrorLocation };

const MAX_BYTES = 10 * 1024 * 1024;
const WARN_BYTES = 2 * 1024 * 1024;

export function indentValue(indent: IndentOption): string | number {
  if (indent === 'tab') return '\t';
  return indent === '4' ? 4 : 2;
}

function typeOf(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

/** Recursively sorts object keys without changing array order. */
export function sortKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort((a, b) => a.localeCompare(b))) {
      result[key] = sortKeysDeep((value as Record<string, unknown>)[key]);
    }
    return result;
  }
  return value;
}

export interface SuggestedFix {
  fixed: string;
  notes: string[];
}

function convertSingleQuotedStrings(text: string): { text: string; changed: boolean } {
  let output = '';
  let changed = false;
  let inDouble = false;
  let inSingle = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index] as string;
    const next = text[index + 1];
    if (inDouble) {
      output += char;
      if (char === '\\' && next !== undefined) {
        output += next;
        index += 1;
      } else if (char === '"') {
        inDouble = false;
      }
      continue;
    }
    if (inSingle) {
      if (char === '\\' && next !== undefined) {
        if (next === "'") output += "'";
        else output += `\\${next}`;
        index += 1;
      } else if (char === "'") {
        output += '"';
        inSingle = false;
      } else if (char === '"') {
        output += '\\"';
      } else if (char === '\n' || char === '\r') {
        output += '\\n';
      } else {
        output += char;
      }
      continue;
    }
    if (char === '"') {
      inDouble = true;
      output += char;
    } else if (char === "'") {
      inSingle = true;
      changed = true;
      output += '"';
    } else {
      output += char;
    }
  }
  return { text: output, changed };
}

/** Conservative fixes for common JSON mistakes: comments, trailing commas and single-quoted strings. */
export function suggestJsonFix(text: string): SuggestedFix | null {
  let fixed = text;
  const notes: string[] = [];
  if (/\/\//.test(fixed) || /\/\*/.test(fixed)) {
    const withoutComments = fixed.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    if (withoutComments !== fixed) {
      fixed = withoutComments;
      notes.push('Removed JavaScript-style comments.');
    }
  }
  const withoutTrailing = fixed.replace(/,\s*([}\]])/g, '$1');
  if (withoutTrailing !== fixed) {
    fixed = withoutTrailing;
    notes.push('Removed trailing commas before a closing brace or bracket.');
  }
  const singleQuoted = convertSingleQuotedStrings(fixed);
  if (singleQuoted.changed) {
    fixed = singleQuoted.text;
    notes.push('Converted single-quoted strings to double quotes.');
  }
  if (notes.length === 0) return null;
  return { fixed, notes };
}

export function locateError(text: string, error: unknown): JsonErrorLocation {
  const message = error instanceof Error ? error.message : 'Invalid JSON.';
  const lineColumn = /line (\d+) column (\d+)/i.exec(message);
  const positionMatch = /position (\d+)/i.exec(message);

  if (lineColumn) {
    return {
      message: cleanMessage(message),
      line: Number(lineColumn[1]),
      column: Number(lineColumn[2]),
      position: positionMatch ? Number(positionMatch[1]) : null,
    };
  }

  if (positionMatch) {
    const position = Number(positionMatch[1]);
    if (Number.isFinite(position) && position >= 0 && position <= text.length) {
      const before = text.slice(0, position);
      const lines = before.split('\n');
      return {
        message: cleanMessage(message),
        line: lines.length,
        column: (lines[lines.length - 1]?.length ?? 0) + 1,
        position,
      };
    }
  }

  return { message: cleanMessage(message), line: null, column: null, position: null };
}

function cleanMessage(message: string): string {
  // Keep the parser's actionable text but remove implementation prefixes.
  return message
    .replace(/^JSON\.parse:\s*/i, '')
    .replace(/\s*in JSON at position.*$/i, '')
    .trim();
}

export function byteLength(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function validateJson(text: string): JsonResult {
  if (!text.trim()) {
    return { ok: false, error: { message: 'Enter JSON to validate.', line: null, column: null, position: null } };
  }
  if (byteLength(text) > MAX_BYTES) {
    return {
      ok: false,
      error: {
        message: 'Input exceeds the 1 MiB limit. Use a smaller payload.',
        line: null,
        column: null,
        position: null,
      },
    };
  }
  try {
    const value: unknown = JSON.parse(text);
    return {
      ok: true,
      output: text,
      valueType: typeOf(value),
      bytes: byteLength(text),
    };
  } catch (error) {
    return { ok: false, error: locateError(text, error) };
  }
}

export function formatJson(text: string, indent: IndentOption = '2', sortKeys = false): JsonResult {
  const validated = validateJson(text);
  if (!validated.ok) return validated;
  try {
    const parsed: unknown = JSON.parse(text);
    const value = sortKeys ? sortKeysDeep(parsed) : parsed;
    const output = JSON.stringify(value, null, indentValue(indent));
    return { ok: true, output, valueType: typeOf(value), bytes: byteLength(output) };
  } catch (error) {
    return { ok: false, error: locateError(text, error) };
  }
}

export function minifyJson(text: string, sortKeys = false): JsonResult {
  const validated = validateJson(text);
  if (!validated.ok) return validated;
  try {
    const parsed: unknown = JSON.parse(text);
    const value = sortKeys ? sortKeysDeep(parsed) : parsed;
    const output = JSON.stringify(value);
    return { ok: true, output, valueType: typeOf(value), bytes: byteLength(output) };
  } catch (error) {
    return { ok: false, error: locateError(text, error) };
  }
}

export function sizeWarning(text: string): string | null {
  const bytes = byteLength(text);
  if (bytes > WARN_BYTES) return `Large input (${Math.round(bytes / 1024)} KiB). Formatting may take a moment.`;
  return null;
}

export const JSON_LIMITS = { maxBytes: MAX_BYTES, warnBytes: WARN_BYTES } as const;

export interface JsonTypeResult {
  ok: true;
  output: string;
}
export type JsonTypeOutcome = JsonTypeResult | { ok: false; error: string };

function tsKey(key: string): string {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
}

function tsType(value: unknown, indent: number): string {
  if (value === null) return 'null';
  if (typeof value === 'string') return 'string';
  if (typeof value === 'number') return 'number';
  if (typeof value === 'boolean') return 'boolean';
  if (Array.isArray(value)) {
    if (value.length === 0) return 'unknown[]';
    const types = Array.from(new Set(value.map((item) => tsType(item, indent))));
    const union = types.length === 1 ? (types[0] as string) : types.join(' | ');
    return `Array<${union}>`;
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return '{}';
    const pad = '  '.repeat(indent + 1);
    const close = '  '.repeat(indent);
    const lines = entries.map(([key, child]) => `${pad}${tsKey(key)}: ${tsType(child, indent + 1)};`);
    return `{\n${lines.join('\n')}\n${close}}`;
  }
  return 'unknown';
}

/** Generates TypeScript interfaces/types from valid JSON input without changing values. */
export function jsonToTypeScript(text: string, rootName = 'Root'): JsonTypeOutcome {
  const validated = validateJson(text);
  if (!validated.ok) return { ok: false, error: validated.error.message };
  const safeName = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(rootName) ? rootName : 'Root';
  try {
    const value: unknown = JSON.parse(text);
    const body = tsType(value, 0);
    if (body.startsWith('{')) return { ok: true, output: `export interface ${safeName} ${body}\n` };
    return { ok: true, output: `export type ${safeName} = ${body};\n` };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Invalid JSON.' };
  }
}

export interface JsonDiffChange {
  path: string;
  kind: 'added' | 'removed' | 'changed';
  oldValue?: string;
  newValue?: string;
}

export type JsonDiffOutcome = { ok: true; changes: JsonDiffChange[]; output: string } | { ok: false; error: string };

function formatValue(value: unknown): string {
  return JSON.stringify(value);
}

function collectJsonDiff(oldValue: unknown, newValue: unknown, path: string, changes: JsonDiffChange[]): void {
  if (oldValue === newValue) return;
  const oldIsArray = Array.isArray(oldValue);
  const newIsArray = Array.isArray(newValue);
  if (oldIsArray && newIsArray) {
    const max = Math.max(oldValue.length, newValue.length);
    for (let index = 0; index < max; index += 1) {
      const childPath = `${path}[${index}]`;
      if (index >= oldValue.length) {
        changes.push({ path: childPath, kind: 'added', newValue: formatValue(newValue[index]) });
      } else if (index >= newValue.length) {
        changes.push({ path: childPath, kind: 'removed', oldValue: formatValue(oldValue[index]) });
      } else {
        collectJsonDiff(oldValue[index], newValue[index], childPath, changes);
      }
    }
    return;
  }
  const oldIsObject = oldValue !== null && typeof oldValue === 'object';
  const newIsObject = newValue !== null && typeof newValue === 'object';
  if (oldIsObject && newIsObject) {
    const oldRecord = oldValue as Record<string, unknown>;
    const newRecord = newValue as Record<string, unknown>;
    const keys = Array.from(new Set([...Object.keys(oldRecord), ...Object.keys(newRecord)])).sort();
    for (const key of keys) {
      const childPath = `${path}.${key}`;
      if (!Object.prototype.hasOwnProperty.call(oldRecord, key)) {
        changes.push({ path: childPath, kind: 'added', newValue: formatValue(newRecord[key]) });
      } else if (!Object.prototype.hasOwnProperty.call(newRecord, key)) {
        changes.push({ path: childPath, kind: 'removed', oldValue: formatValue(oldRecord[key]) });
      } else {
        collectJsonDiff(oldRecord[key], newRecord[key], childPath, changes);
      }
    }
    return;
  }
  changes.push({
    path,
    kind: 'changed',
    oldValue: formatValue(oldValue),
    newValue: formatValue(newValue),
  });
}

/** Structural JSON diff that reports changed paths instead of text formatting noise. */
export function diffJsonValues(oldText: string, newText: string): JsonDiffOutcome {
  let oldValue: unknown;
  let newValue: unknown;
  try {
    oldValue = JSON.parse(oldText);
  } catch (error) {
    return { ok: false, error: `Original JSON error: ${error instanceof Error ? error.message : 'invalid JSON'}` };
  }
  try {
    newValue = JSON.parse(newText);
  } catch (error) {
    return { ok: false, error: `Comparison JSON error: ${error instanceof Error ? error.message : 'invalid JSON'}` };
  }
  const changes: JsonDiffChange[] = [];
  collectJsonDiff(oldValue, newValue, '$', changes);
  const lines = changes.map((change) => {
    if (change.kind === 'added') return `+ ${change.path} = ${change.newValue ?? ''}`;
    if (change.kind === 'removed') return `- ${change.path} = ${change.oldValue ?? ''}`;
    return `~ ${change.path}: ${change.oldValue ?? ''} → ${change.newValue ?? ''}`;
  });
  return {
    ok: true,
    changes,
    output: changes.length === 0 ? 'No structural differences.' : lines.join('\n'),
  };
}
