/** Pure text transformations and counts. */
import { countWords } from './word-segment';

export interface TextCounts {
  characters: number;
  words: number;
  lines: number;
  bytes: number;
  sentences: number;
}

export function normalizeNewlines(text: string): string {
  return text.replace(/\r\n?/g, '\n');
}

export function hasWindowsNewlines(text: string): boolean {
  return text.includes('\r');
}

function linesOf(text: string): string[] {
  const normalized = normalizeNewlines(text);
  return normalized.length === 0 ? [] : normalized.split('\n');
}

export function upperCase(text: string): string {
  return normalizeNewlines(text).toUpperCase();
}

export function lowerCase(text: string): string {
  return normalizeNewlines(text).toLowerCase();
}

export function titleCase(text: string): string {
  return normalizeNewlines(text)
    .toLowerCase()
    .replace(/(^|[\s\-–—/(])(\p{L})/gu, (_match, prefix: string, letter: string) => prefix + letter.toUpperCase());
}

export function sentenceCase(text: string): string {
  return normalizeNewlines(text)
    .toLowerCase()
    .replace(/(^|[.!?]\s+|\n\s*)(\p{L})/gu, (_match, prefix: string, letter: string) => prefix + letter.toUpperCase());
}

export function trimLines(text: string): string {
  return linesOf(text)
    .map((line) => line.trim())
    .join('\n');
}

export function collapseSpaces(text: string): string {
  return normalizeNewlines(text)
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n');
}

export function removeBlankLines(text: string): string {
  return linesOf(text)
    .filter((line) => line.trim() !== '')
    .join('\n');
}

const codepointCompare = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

export function sortLines(text: string, locale?: string): string {
  const lines = linesOf(text);
  const collator = locale ? new Intl.Collator(locale) : null;
  // Array.prototype.sort is stable in modern browsers and Node.
  return lines.sort((a, b) => (collator ? collator.compare(a, b) : codepointCompare(a, b))).join('\n');
}

export function dedupeLines(text: string, trimBefore = false): string {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const line of linesOf(text)) {
    const key = trimBefore ? line.trim() : line;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(line);
  }
  return result.join('\n');
}

export function reverseLines(text: string): string {
  return linesOf(text).reverse().join('\n');
}

export function countText(text: string): TextCounts {
  const normalized = normalizeNewlines(text);
  const trimmed = normalized.trim();
  const words = trimmed ? countWords(trimmed) : 0;
  const lines = trimmed ? normalized.split('\n').length : 0;
  const sentences = trimmed ? (trimmed.match(/[.!?…]+(?=\s|$)/gu)?.length ?? 0) : 0;
  return {
    characters: Array.from(normalized).length,
    words,
    lines,
    bytes: new TextEncoder().encode(normalized).length,
    sentences,
  };
}

export const TEXT_OPERATIONS = [
  'upper',
  'lower',
  'title',
  'sentence',
  'trim',
  'collapse',
  'remove-blank',
  'sort',
  'sort-locale',
  'dedupe',
  'dedupe-trim',
  'reverse',
] as const;

export type TextOperation = (typeof TEXT_OPERATIONS)[number];

export function applyOperation(text: string, operation: TextOperation): string {
  switch (operation) {
    case 'upper':
      return upperCase(text);
    case 'lower':
      return lowerCase(text);
    case 'title':
      return titleCase(text);
    case 'sentence':
      return sentenceCase(text);
    case 'trim':
      return trimLines(text);
    case 'collapse':
      return collapseSpaces(text);
    case 'remove-blank':
      return removeBlankLines(text);
    case 'sort':
      return sortLines(text);
    case 'sort-locale':
      return sortLines(text, 'en');
    case 'dedupe':
      return dedupeLines(text, false);
    case 'dedupe-trim':
      return dedupeLines(text, true);
    case 'reverse':
      return reverseLines(text);
    default:
      return text;
  }
}

export type PipelineSortMode = 'none' | 'codepoint' | 'locale';
export type PipelineCaseMode = 'none' | 'upper' | 'lower' | 'title' | 'sentence';

export interface TextPipelineOptions {
  cleanWhitespace: boolean;
  deduplicate: boolean;
  sort: PipelineSortMode;
  caseTransform: PipelineCaseMode;
}

export const DEFAULT_TEXT_PIPELINE_OPTIONS: TextPipelineOptions = {
  cleanWhitespace: true,
  deduplicate: true,
  sort: 'codepoint',
  caseTransform: 'none',
};

export interface TextPipelineResult {
  output: string;
  steps: string[];
}

/**
 * Deterministic multi-step text pipeline. Steps always run in this order:
 * clean whitespace -> deduplicate lines -> sort lines -> transform case.
 */
export function applyTextPipeline(text: string, options: TextPipelineOptions): TextPipelineResult {
  let output = normalizeNewlines(text);
  const steps: string[] = [];
  if (options.cleanWhitespace) {
    output = removeBlankLines(collapseSpaces(output));
    steps.push('Clean whitespace');
  }
  if (options.deduplicate) {
    output = dedupeLines(output, false);
    steps.push('Deduplicate lines');
  }
  if (options.sort !== 'none') {
    output = sortLines(output, options.sort === 'locale' ? 'en' : undefined);
    steps.push(options.sort === 'locale' ? 'Sort lines (English)' : 'Sort lines (code point)');
  }
  if (options.caseTransform !== 'none') {
    output = applyOperation(output, options.caseTransform);
    steps.push(`Transform case: ${options.caseTransform}`);
  }
  return { output, steps };
}
