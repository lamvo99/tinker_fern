import { describe, expect, it } from 'vitest';
import { computeDiff, diffSummary, normalizeLabel, DIFF_LIMIT_BYTES } from '../../src/tools/diff/logic';

describe('text diff', () => {
  it('reports identical text as unchanged', () => {
    const result = computeDiff('a\nb\nc', 'a\nb\nc');
    expect('error' in result).toBe(false);
    if ('rows' in result) {
      expect(result.stats).toEqual({ added: 0, removed: 0, unchanged: 3 });
      expect(result.rows.every((row) => row.type === 'equal')).toBe(true);
      expect(diffSummary(result.stats)).toContain('identical');
    }
  });

  it('detects insertions, deletions and changes', () => {
    const result = computeDiff('one\ntwo\nthree', 'one\nTWO\nthree\nfour');
    expect('rows' in result).toBe(true);
    if ('rows' in result) {
      const added = result.rows.filter((row) => row.type === 'add').map((row) => row.text);
      const removed = result.rows.filter((row) => row.type === 'remove').map((row) => row.text);
      expect(added).toContain('TWO');
      expect(added).toContain('four');
      expect(removed).toContain('two');
      expect(result.unified).toContain('--- original');
      expect(result.unified).toContain('+four');
      expect(result.unified).toContain('-two');
    }
  });

  it('handles empty versus non-empty input', () => {
    const result = computeDiff('', 'new line');
    expect('rows' in result).toBe(true);
    if ('rows' in result) {
      expect(result.stats.added).toBe(1);
      expect(result.stats.removed).toBe(0);
    }
  });

  it('normalizes CRLF but records a note', () => {
    const result = computeDiff('a\r\nb', 'a\nb');
    expect('rows' in result).toBe(true);
    if ('rows' in result) {
      expect(result.stats.added + result.stats.removed).toBe(0);
      expect(result.normalizedWindows).toBe(true);
      expect(normalizeLabel(result).join(' ')).toContain('normalized to LF');
    }
  });

  it('preserves Unicode lines', () => {
    const result = computeDiff('Xin chào 👋', 'Xin chào 🌏');
    expect('rows' in result).toBe(true);
    if ('rows' in result) {
      expect(result.unified).toContain('👋');
      expect(result.unified).toContain('🌏');
    }
  });

  it('tracks trailing newline differences', () => {
    const result = computeDiff('a\n', 'a');
    expect('rows' in result).toBe(true);
    if ('rows' in result) expect(result.trailingNewlineChanged).toBe(true);
  });

  it('rejects inputs over the byte limit', () => {
    const big = 'a\n'.repeat(DIFF_LIMIT_BYTES / 2 + 10);
    const result = computeDiff(big, 'b');
    expect('error' in result).toBe(true);
  });

  it('assigns line numbers on both sides', () => {
    const result = computeDiff('a\nb', 'a\nc');
    expect('rows' in result).toBe(true);
    if ('rows' in result) {
      const add = result.rows.find((row) => row.type === 'add');
      const remove = result.rows.find((row) => row.type === 'remove');
      expect(add?.newLine).toBe(2);
      expect(add?.oldLine).toBeNull();
      expect(remove?.oldLine).toBe(2);
      expect(remove?.newLine).toBeNull();
    }
  });

  it('diffs words and characters with clear summaries', () => {
    const words = computeDiff('hello world', 'hello brave world', { granularity: 'words' });
    expect('rows' in words).toBe(true);
    if ('rows' in words) {
      expect(words.rows.some((row) => row.type === 'add' && row.text.includes('brave'))).toBe(true);
      expect(diffSummary(words.stats, 'words')).toContain('word change');
    }
    const chars = computeDiff('cat', 'cut', { granularity: 'chars' });
    expect('rows' in chars).toBe(true);
    if ('rows' in chars) {
      expect(chars.rows.some((row) => row.type === 'remove' && row.text === 'a')).toBe(true);
      expect(chars.rows.some((row) => row.type === 'add' && row.text === 'u')).toBe(true);
    }
  });

  it('can ignore whitespace differences', () => {
    const result = computeDiff('  a   b  \n c', 'a b\nc', { ignoreWhitespace: true });
    expect('rows' in result).toBe(true);
    if ('rows' in result) {
      expect(result.stats.added + result.stats.removed).toBe(0);
      expect(result.ignoredWhitespace).toBe(true);
      expect(normalizeLabel(result).join(' ')).toContain('Whitespace');
    }
  });
});
