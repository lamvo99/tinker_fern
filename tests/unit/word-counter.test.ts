import { describe, expect, it } from 'vitest';
import { DEFAULT_LIMITS, countStatistics, formatSummary, limitStatus } from '../../src/tools/word-counter/logic';

describe('word counter', () => {
  it('returns zero for empty text', () => {
    const stats = countStatistics('');
    expect(stats.words).toBe(0);
    expect(stats.characters).toBe(0);
    expect(stats.charactersNoSpaces).toBe(0);
    expect(stats.sentences).toBe(0);
    expect(stats.paragraphs).toBe(0);
    expect(stats.lines).toBe(0);
    expect(stats.readingMinutes).toBe(0);
  });

  it('counts a simple sentence', () => {
    const stats = countStatistics('Hello world');
    expect(stats.words).toBe(2);
    expect(stats.characters).toBe(11);
    expect(stats.charactersNoSpaces).toBe(10);
    expect(stats.sentences).toBe(1);
  });

  it('counts paragraphs and lines', () => {
    const stats = countStatistics('a\n\nb');
    expect(stats.paragraphs).toBe(2);
    expect(stats.lines).toBe(3);
    expect(stats.words).toBe(2);
  });

  it('counts sentences and contractions', () => {
    expect(countStatistics('Hi. Bye!').sentences).toBe(2);
    expect(countStatistics("don't stop").words).toBe(2);
  });

  it('counts emoji as one grapheme', () => {
    expect(countStatistics('👍🏽').characters).toBe(1);
    expect(countStatistics('👨‍👩‍👧‍👦').characters).toBe(1);
  });

  it('counts Vietnamese words', () => {
    expect(countStatistics('Xin chào thế giới').words).toBe(4);
  });

  it('segments Japanese, Chinese and Thai text without spaces', () => {
    expect(countStatistics('日本語のテストです').words).toBeGreaterThan(2);
    expect(countStatistics('你好世界').words).toBeGreaterThan(1);
    expect(countStatistics('ภาษาไทยไม่มีช่องว่าง').words).toBeGreaterThan(2);
    expect(countStatistics('日本語のテストです').words).toBe(4);
    expect(countStatistics('ภาษาไทยไม่มีช่องว่าง').words).toBe(5);
  });

  it('counts a URL as one word', () => {
    expect(countStatistics('https://example.com/a/b?c=1').words).toBe(1);
    expect(countStatistics('Read https://example.com now').words).toBe(3);
  });

  it('returns top keywords without English stop words', () => {
    const stats = countStatistics('image image image the the photo photo');
    expect(stats.topWords[0]).toEqual({ word: 'image', count: 3 });
    expect(stats.topWords.some((entry) => entry.word === 'the')).toBe(false);
  });

  it('computes reading and speaking estimates', () => {
    const stats = countStatistics('word '.repeat(225));
    expect(stats.readingMinutes).toBe(1);
    expect(stats.speakingMinutes).toBeCloseTo(1.7, 1);
  });

  it('uses Intl.Segmenter for large CJK text too', () => {
    const phrase = '日本語のテストです';
    const words = countStatistics(phrase).words;
    const stats = countStatistics(`${phrase} `.repeat(6_000));
    expect(stats.words).toBe(words * 6_000);
    expect(stats.topWords).toEqual([]);
  });

  it('handles 1 MiB of text with Segmenter within the performance budget', () => {
    const text = 'lorem ipsum dolor sit amet '.repeat(40_000).slice(0, 1024 * 1024);
    const start = performance.now();
    const stats = countStatistics(text);
    const elapsed = performance.now() - start;
    expect(stats.words).toBeGreaterThan(100_000);
    expect(stats.characters).toBe(1024 * 1024);
    expect(elapsed).toBeLessThan(10_000);
  });

  it('reports post limits and custom limits', () => {
    expect(limitStatus(10, 100)).toEqual({ over: false, remaining: 90, percent: 10 });
    expect(limitStatus(160, 160)).toEqual({ over: false, remaining: 0, percent: 100 });
    expect(limitStatus(161, 160).over).toBe(true);
    expect(DEFAULT_LIMITS.map((limit) => limit.max)).toEqual([280, 160, 60, 160]);
  });

  it('formats a copyable summary', () => {
    const summary = formatSummary(countStatistics('Hello world'));
    expect(summary).toContain('2 words');
    expect(summary).toContain('11 characters');
    expect(summary).toContain('1 sentences');
  });
});
