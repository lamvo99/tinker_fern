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

const MAX_BYTES = 1024 * 1024;
const WARN_BYTES = 256 * 1024;

export function indentValue(indent: IndentOption): string | number {
  if (indent === 'tab') return '\t';
  return indent === '4' ? 4 : 2;
}

function typeOf(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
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

export function formatJson(text: string, indent: IndentOption = '2'): JsonResult {
  const validated = validateJson(text);
  if (!validated.ok) return validated;
  try {
    const value: unknown = JSON.parse(text);
    const output = JSON.stringify(value, null, indentValue(indent));
    return { ok: true, output, valueType: typeOf(value), bytes: byteLength(output) };
  } catch (error) {
    return { ok: false, error: locateError(text, error) };
  }
}

export function minifyJson(text: string): JsonResult {
  const validated = validateJson(text);
  if (!validated.ok) return validated;
  try {
    const value: unknown = JSON.parse(text);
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
