/** Word/character counting with Intl.Segmenter and graceful fallbacks. */

import {
  URL_TOKEN,
  countCharacters,
  countWords,
  hasWordSegmenter,
  segmentWordTokens,
} from '../../lib/word-segment';

export interface TextStatistics {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingMinutes: number;
  speakingMinutes: number;
  longestWord: string;
  averageWordLength: number;
  topWords: Array<{ word: string; count: number }>;
}

const STOP_WORDS = new Set([
  'a',
  'an',
  'and',
  'are',
  'as',
  'at',
  'be',
  'but',
  'by',
  'for',
  'from',
  'has',
  'have',
  'he',
  'her',
  'his',
  'i',
  'in',
  'is',
  'it',
  'its',
  'of',
  'on',
  'or',
  'our',
  'she',
  'that',
  'the',
  'their',
  'them',
  'they',
  'this',
  'to',
  'was',
  'we',
  'were',
  'will',
  'with',
  'you',
  'your',
]);

const LARGE_TEXT_THRESHOLD = 50_000;

function codePointLength(value: string): number {
  let length = 0;
  for (const _char of value) length += 1;
  return length;
}

function normalize(text: string): string {
  return text.normalize('NFC').replace(/\r\n?/g, '\n');
}

function sentenceCount(text: string): number {
  if (!text.trim()) return 0;
  if (text.length <= LARGE_TEXT_THRESHOLD && hasWordSegmenter()) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'sentence' });
    let count = 0;
    for (const part of segmenter.segment(text)) {
      if (part.segment.trim().length > 0) count += 1;
    }
    return count;
  }
  return (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? []).filter((part) => part.trim().length > 0).length;
}

export function countStatistics(input: string, options: { keywordStopWords?: boolean } = {}): TextStatistics {
  const text = normalize(input);
  const trimmed = text.trim();
  if (!text) {
    return {
      characters: 0,
      charactersNoSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingMinutes: 0,
      speakingMinutes: 0,
      longestWord: '',
      averageWordLength: 0,
      topWords: [],
    };
  }

  const { characters, noSpaces: charactersNoSpaces } = countCharacters(text);
  const lines = trimmed ? text.split('\n').length : 0;
  const paragraphs = trimmed ? text.split(/\n\s*\n/).filter((part) => part.trim().length > 0).length : 0;

  if (text.length > LARGE_TEXT_THRESHOLD) {
    // Large inputs still use Intl.Segmenter for accurate word counts (including
    // CJK and Thai), but skip keyword frequencies and longest-word tracking so
    // the tab stays responsive near the 1 MiB limit.
    const words = countWords(text);
    return {
      characters,
      charactersNoSpaces,
      words,
      sentences: sentenceCount(trimmed),
      paragraphs,
      lines,
      readingMinutes: words > 0 ? Math.max(0.1, Math.round((words / 225) * 10) / 10) : 0,
      speakingMinutes: words > 0 ? Math.max(0.1, Math.round((words / 130) * 10) / 10) : 0,
      longestWord: '',
      averageWordLength: words > 0 ? Math.round((charactersNoSpaces / words) * 10) / 10 : 0,
      topWords: [],
    };
  }

  const tokens = segmentWordTokens(text);
  const words = tokens.length;

  const keywordStopWords = options.keywordStopWords ?? true;
  const frequencies = new Map<string, number>();
  for (const token of tokens) {
    const word = token.toLocaleLowerCase('en');
    if (word === URL_TOKEN) continue;
    if (keywordStopWords && STOP_WORDS.has(word)) continue;
    if (word.length < 2 && !/\p{N}/u.test(word)) continue;
    frequencies.set(word, (frequencies.get(word) ?? 0) + 1);
  }
  const topWords = [...frequencies.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10)
    .map(([word, count]) => ({ word, count }));

  let longestWord = '';
  let longestLength = 0;
  for (const token of tokens) {
    const length = codePointLength(token);
    if (length > longestLength) {
      longestLength = length;
      longestWord = token;
    }
  }
  const averageWordLength = words > 0 ? charactersNoSpaces / words : 0;

  return {
    characters,
    charactersNoSpaces,
    words,
    sentences: sentenceCount(trimmed),
    paragraphs,
    lines,
    readingMinutes: words > 0 ? Math.max(0.1, Math.round((words / 225) * 10) / 10) : 0,
    speakingMinutes: words > 0 ? Math.max(0.1, Math.round((words / 130) * 10) / 10) : 0,
    longestWord,
    averageWordLength: Math.round(averageWordLength * 10) / 10,
    topWords,
  };
}

export interface LimitDefinition {
  id: string;
  label: string;
  max: number;
}

export const DEFAULT_LIMITS: LimitDefinition[] = [
  { id: 'twitter', label: 'X / Twitter post', max: 280 },
  { id: 'sms', label: 'SMS message', max: 160 },
  { id: 'meta-title', label: 'Meta title', max: 60 },
  { id: 'meta-description', label: 'Meta description', max: 160 },
];

export function limitStatus(characters: number, max: number): { over: boolean; remaining: number; percent: number } {
  const remaining = max - characters;
  return {
    over: remaining < 0,
    remaining,
    percent: Math.min(100, Math.max(0, (characters / max) * 100)),
  };
}

export function formatSummary(statistics: TextStatistics): string {
  return `${statistics.words} words · ${statistics.characters} characters · ${statistics.sentences} sentences · ${statistics.readingMinutes} min read`;
}
