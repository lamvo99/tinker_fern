/** Word/character counting with Intl.Segmenter and graceful fallbacks. */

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

const URL_PATTERN = /https?:\/\/[^\s]+|www\.[^\s]+/giu;
const WORD_FALLBACK = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;

const LARGE_TEXT_THRESHOLD = 50_000;

function graphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

function characterCounts(text: string): { total: number; noSpaces: number } {
  if (text.length > LARGE_TEXT_THRESHOLD) {
    // Fast path for large documents: count Unicode code points without allocating.
    let total = 0;
    let noSpaces = 0;
    for (const char of text) {
      total += 1;
      if (!/\s/u.test(char)) noSpaces += 1;
    }
    return { total, noSpaces };
  }
  const parts = graphemes(text);
  return {
    total: parts.length,
    noSpaces: parts.filter((char) => !/\s/u.test(char)).length,
  };
}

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
  if (text.length <= LARGE_TEXT_THRESHOLD && typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
    return Array.from(segmenter.segment(text)).filter((part) => part.segment.trim().length > 0).length;
  }
  return (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? []).filter((part) => part.trim().length > 0).length;
}

function wordTokens(text: string): string[] {
  // Keep URLs as one token, as readers perceive them.
  const protectedText = text.replace(URL_PATTERN, ' urltoken ');
  if (text.length <= LARGE_TEXT_THRESHOLD && typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'word' });
    return Array.from(segmenter.segment(protectedText))
      .filter((part) => part.isWordLike)
      .map((part) => part.segment);
  }
  return protectedText.match(WORD_FALLBACK) ?? [];
}

export function countStatistics(input: string, options: { keywordStopWords?: boolean } = {}): TextStatistics {
  const text = normalize(input);
  const trimmed = text.trim();
  if (text.length > LARGE_TEXT_THRESHOLD) {
    let noSpaces = 0;
    for (let index = 0; index < text.length; index += 1) {
      const code = text.charCodeAt(index);
      if (code !== 32 && code !== 10 && code !== 9 && code !== 13) noSpaces += 1;
    }
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    return {
      characters: text.length,
      charactersNoSpaces: noSpaces,
      words,
      sentences: (trimmed.match(/[.!?](?=\s|$)/g) ?? []).length,
      paragraphs: trimmed ? text.split(/\n\s*\n/).filter((part) => part.trim().length > 0).length : 0,
      lines: trimmed ? text.split('\n').length : 0,
      readingMinutes: words > 0 ? Math.max(0.1, Math.round((words / 225) * 10) / 10) : 0,
      speakingMinutes: words > 0 ? Math.max(0.1, Math.round((words / 130) * 10) / 10) : 0,
      longestWord: '',
      averageWordLength: words > 0 ? Math.round((noSpaces / words) * 10) / 10 : 0,
      topWords: [],
    };
  }

  const { total: characters, noSpaces: charactersNoSpaces } = characterCounts(text);
  const tokens = wordTokens(text);
  const lines = trimmed ? text.split('\n').length : 0;
  const paragraphs = trimmed ? text.split(/\n\s*\n/).filter((part) => part.trim().length > 0).length : 0;
  const words = tokens.length;

  const keywordStopWords = options.keywordStopWords ?? true;
  const frequencies = new Map<string, number>();
  for (const token of tokens) {
    const word = token.toLocaleLowerCase('en');
    if (word === 'urltoken') continue;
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
