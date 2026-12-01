/** Deterministic line-based diff built on jsdiff (BSD-3-Clause). */
import { diffArrays } from 'diff';

export type DiffType = 'equal' | 'add' | 'remove';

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

export interface DiffResult {
  rows: DiffRow[];
  stats: DiffStats;
  unified: string;
  normalizedWindows: boolean;
  trailingNewlineChanged: boolean;
}

export const DIFF_LIMIT_BYTES = 500 * 1024;

export interface DiffError {
  error: string;
}

function normalize(text: string): { text: string; normalized: boolean } {
  const normalized = text.replace(/\r\n?/g, '\n');
  return { text: normalized, normalized: normalized !== text };
}

function splitLines(text: string): string[] {
  if (text === '') return [];
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  return lines;
}

export function computeDiff(oldText: string, newText: string): DiffResult | DiffError {
  const oldBytes = new TextEncoder().encode(oldText).length;
  const newBytes = new TextEncoder().encode(newText).length;
  if (oldBytes > DIFF_LIMIT_BYTES) return { error: 'The original text exceeds the 500 KiB limit.' };
  if (newBytes > DIFF_LIMIT_BYTES) return { error: 'The revised text exceeds the 500 KiB limit.' };

  const oldNorm = normalize(oldText);
  const newNorm = normalize(newText);
  // diffArrays performs a minimal line-level diff, so unchanged lines stay context.
  const changes = diffArrays(splitLines(oldNorm.text), splitLines(newNorm.text));

  const rows: DiffRow[] = [];
  const stats: DiffStats = { added: 0, removed: 0, unchanged: 0 };
  let oldLine = 1;
  let newLine = 1;

  for (const change of changes) {
    const lines = change.value;
    for (const text of lines) {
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

  const unifiedLines = ['--- original', '+++ modified'];
  for (const row of rows) {
    const prefix = row.type === 'add' ? '+' : row.type === 'remove' ? '-' : ' ';
    unifiedLines.push(`${prefix}${row.text}`);
  }

  const oldTrailing = oldNorm.text.endsWith('\n');
  const newTrailing = newNorm.text.endsWith('\n');

  return {
    rows,
    stats,
    unified: unifiedLines.join('\n'),
    normalizedWindows: oldNorm.normalized || newNorm.normalized,
    trailingNewlineChanged: oldTrailing !== newTrailing,
  };
}

export function diffSummary(stats: DiffStats): string {
  if (stats.added === 0 && stats.removed === 0) return 'The texts are identical.';
  return `${stats.added} line${stats.added === 1 ? '' : 's'} added, ${stats.removed} line${
    stats.removed === 1 ? '' : 's'
  } removed, ${stats.unchanged} unchanged.`;
}

export function normalizeLabel(result: DiffResult): string[] {
  const notes: string[] = [];
  if (result.normalizedWindows) notes.push('Windows line endings were normalized to LF for comparison.');
  if (result.trailingNewlineChanged) notes.push('The trailing newline differs between the two texts.');
  return notes;
}
