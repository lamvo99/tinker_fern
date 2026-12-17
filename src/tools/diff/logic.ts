/** Deterministic text diff built on jsdiff (BSD-3-Clause). Supports lines, words and characters. */
import { diffArrays } from 'diff';

export type DiffType = 'equal' | 'add' | 'remove';
export type DiffGranularity = 'lines' | 'words' | 'chars';

export interface DiffRow {
  type: DiffType;
  text: string;
  oldLine: number | null;
  newLine: number | null;
}

export interface DiffStats {
  added: number;
  removed: number;
  unchanged: number;
}

export interface DiffOptions {
  granularity?: DiffGranularity;
  ignoreWhitespace?: boolean;
}

export interface DiffResult {
  rows: DiffRow[];
  stats: DiffStats;
  unified: string;
  normalizedWindows: boolean;
  trailingNewlineChanged: boolean;
  granularity: DiffGranularity;
  ignoredWhitespace: boolean;
}

export const DIFF_LIMIT_BYTES = 500 * 1024;

export interface DiffError {
  error: string;
}

function normalize(text: string): { text: string; normalized: boolean } {
  const normalized = text.replace(/\r\n?/g, '\n');
  return { text: normalized, normalized: normalized !== text };
}

function normalizeWhitespace(text: string): string {
  return text
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length > 0)
    .join('\n');
}

function splitLines(text: string): string[] {
  if (text === '') return [];
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  return lines;
}

function tokenizeWords(text: string): string[] {
  if (text === '') return [];
  return text.match(/\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]+/gu) ?? [];
}

function tokenizeChars(text: string): string[] {
  return Array.from(text);
}

function buildUnified(rows: DiffRow[]): string {
  const lines = ['--- original', '+++ modified'];
  for (const row of rows) {
    const prefix = row.type === 'add' ? '+' : row.type === 'remove' ? '-' : ' ';
    for (const part of row.text.split('\n')) lines.push(`${prefix}${part}`);
  }
  return lines.join('\n');
}

export function computeDiff(oldText: string, newText: string, options: DiffOptions = {}): DiffResult | DiffError {
  const granularity = options.granularity ?? 'lines';
  const ignoreWhitespace = options.ignoreWhitespace === true;
  const oldBytes = new TextEncoder().encode(oldText).length;
  const newBytes = new TextEncoder().encode(newText).length;
  if (oldBytes > DIFF_LIMIT_BYTES) return { error: 'The original text exceeds the 500 KiB limit.' };
  if (newBytes > DIFF_LIMIT_BYTES) return { error: 'The revised text exceeds the 500 KiB limit.' };

  const oldNorm = normalize(oldText);
  const newNorm = normalize(newText);
  const oldCompare = ignoreWhitespace ? normalizeWhitespace(oldNorm.text) : oldNorm.text;
  const newCompare = ignoreWhitespace ? normalizeWhitespace(newNorm.text) : newNorm.text;

  const rows: DiffRow[] = [];
  const stats: DiffStats = { added: 0, removed: 0, unchanged: 0 };
  let oldLine = 1;
  let newLine = 1;

  if (granularity === 'lines') {
    // diffArrays performs a minimal line-level diff, so unchanged lines stay context.
    const changes = diffArrays(splitLines(oldCompare), splitLines(newCompare));
    for (const change of changes) {
      for (const text of change.value) {
        if (change.added) {
          rows.push({ type: 'add', text, oldLine: null, newLine });
          newLine += 1;
          stats.added += 1;
        } else if (change.removed) {
          rows.push({ type: 'remove', text, oldLine, newLine: null });
          oldLine += 1;
          stats.removed += 1;
        } else {
          rows.push({ type: 'equal', text, oldLine, newLine });
          oldLine += 1;
          newLine += 1;
          stats.unchanged += 1;
        }
      }
    }
  } else {
    const oldTokens = granularity === 'words' ? tokenizeWords(oldCompare) : tokenizeChars(oldCompare);
    const newTokens = granularity === 'words' ? tokenizeWords(newCompare) : tokenizeChars(newCompare);
    const changes = diffArrays(oldTokens, newTokens);
    for (const change of changes) {
      const text = change.value.join('');
      if (!text) continue;
      if (change.added) {
        rows.push({ type: 'add', text, oldLine: null, newLine: null });
        stats.added += 1;
      } else if (change.removed) {
        rows.push({ type: 'remove', text, oldLine: null, newLine: null });
        stats.removed += 1;
      } else {
        rows.push({ type: 'equal', text, oldLine: null, newLine: null });
        stats.unchanged += 1;
      }
    }
  }

  const oldTrailing = oldNorm.text.endsWith('\n');
  const newTrailing = newNorm.text.endsWith('\n');

  return {
    rows,
    stats,
    unified: buildUnified(rows),
    normalizedWindows: oldNorm.normalized || newNorm.normalized,
    trailingNewlineChanged: oldTrailing !== newTrailing,
    granularity,
    ignoredWhitespace: ignoreWhitespace,
  };
}

export function diffSummary(stats: DiffStats, granularity: DiffGranularity = 'lines'): string {
  if (stats.added === 0 && stats.removed === 0) return 'The texts are identical.';
  const unit = granularity === 'lines' ? 'line' : granularity === 'words' ? 'word change' : 'character change';
  return `${stats.added} ${unit}${stats.added === 1 ? '' : 's'} added, ${stats.removed} ${unit}${
    stats.removed === 1 ? '' : 's'
  } removed, ${stats.unchanged} unchanged.`;
}

export function normalizeLabel(result: DiffResult): string[] {
  const notes: string[] = [];
  if (result.normalizedWindows) notes.push('Windows line endings were normalized to LF for comparison.');
  if (result.ignoredWhitespace) notes.push('Whitespace differences were normalized and ignored.');
  if (result.trailingNewlineChanged) notes.push('The trailing newline differs between the two texts.');
  return notes;
}
