import { describe, expect, it } from 'vitest';
import {
  applyOperation,
  applyTextPipeline,
  collapseSpaces,
  countText,
  dedupeLines,
  lowerCase,
  normalizeNewlines,
  removeBlankLines,
  reverseLines,
  sentenceCase,
  sortLines,
  titleCase,
  trimLines,
  upperCase,
} from '../../src/tools/text/logic';

describe('text toolkit', () => {
  it('counts empty input as zero without throwing', () => {
    expect(countText('')).toEqual({ characters: 0, words: 0, lines: 0, bytes: 0, sentences: 0 });
  });

  it('counts Unicode, emoji and CJK safely', () => {
    const counts = countText('Xin chào 👋\n第二行');
    expect(counts.characters).toBe(Array.from('Xin chào 👋\n第二行').length);
    expect(counts.lines).toBe(2);
    expect(counts.words).toBe(4);
    expect(counts.bytes).toBe(new TextEncoder().encode('Xin chào 👋\n第二行').length);
    expect(counts.bytes).toBeGreaterThan(counts.characters);
  });

  it('segments Japanese, Chinese and Thai words without spaces', () => {
    expect(countText('日本語のテストです').words).toBe(4);
    expect(countText('你好世界').words).toBeGreaterThan(1);
    expect(countText('ภาษาไทยไม่มีช่องว่าง').words).toBe(5);
    expect(countText('Read https://example.com now').words).toBe(3);
  });

  it('changes case with Unicode awareness', () => {
    expect(upperCase('straße')).toBe('STRASSE');
    expect(lowerCase('İSTANBUL')).toBe('i̇stanbul');
    expect(titleCase('hello world-friend')).toBe('Hello World-Friend');
    expect(sentenceCase('first sentence. second one! third?')).toBe('First sentence. Second one! Third?');
  });

  it('normalizes CRLF to LF', () => {
    expect(normalizeNewlines('a\r\nb\rc')).toBe('a\nb\nc');
    expect(applyOperation('a\r\nb', 'upper')).toBe('A\nB');
  });

  it('trims line edges only', () => {
    expect(trimLines('  a  \n\tb\t')).toBe('a\nb');
  });

  it('collapses repeated spaces and tabs', () => {
    expect(collapseSpaces('a   b\t\tc')).toBe('a b c');
    expect(collapseSpaces('  a  b  ')).toBe('a b');
  });

  it('removes blank lines while preserving content order', () => {
    expect(removeBlankLines('a\n\n  \nb\n')).toBe('a\nb');
  });

  it('sorts deterministically and supports locale sorting', () => {
    expect(sortLines('b\na\nc')).toBe('a\nb\nc');
    expect(sortLines('é\nz\na', 'en')).toBe('a\né\nz');
    expect(sortLines('é\na')).toBe('a\né');
  });

  it('deduplicates keeping the first occurrence and order', () => {
    expect(dedupeLines('b\na\nb\nc\na')).toBe('b\na\nc');
    expect(dedupeLines('a\n a\nb', false)).toBe('a\n a\nb');
    expect(dedupeLines('a\n a\nb', true)).toBe('a\nb');
  });

  it('reverses lines', () => {
    expect(reverseLines('a\nb\nc')).toBe('c\nb\na');
  });

  it('applies every published operation', () => {
    for (const operation of [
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
    ] as const) {
      expect(typeof applyOperation('Hello world', operation)).toBe('string');
    }
  });

  it('runs the multi-step pipeline in deterministic order', () => {
    const result = applyTextPipeline('  beta   x \n\n beta   x\nAlpha   y  ', {
      cleanWhitespace: true,
      deduplicate: true,
      sort: 'codepoint',
      caseTransform: 'upper',
    });
    expect(result.steps).toEqual([
      'Clean whitespace',
      'Deduplicate lines',
      'Sort lines (code point)',
      'Transform case: upper',
    ]);
    expect(result.output).toBe('ALPHA Y\nBETA X');
  });

  it('skips disabled pipeline steps and reports them', () => {
    const result = applyTextPipeline('b\na\nb', {
      cleanWhitespace: false,
      deduplicate: true,
      sort: 'none',
      caseTransform: 'none',
    });
    expect(result.steps).toEqual(['Deduplicate lines']);
    expect(result.output).toBe('b\na');
    const unchanged = applyTextPipeline('b\na', {
      cleanWhitespace: false,
      deduplicate: false,
      sort: 'none',
      caseTransform: 'none',
    });
    expect(unchanged.steps).toEqual([]);
    expect(unchanged.output).toBe('b\na');
  });
});
