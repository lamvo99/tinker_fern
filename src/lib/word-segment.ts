/**
 * Shared Unicode word and grapheme counting.
 *
 * Intl.Segmenter handles scripts without spaces (Chinese, Japanese, Thai) and
 * contractions, so Word Counter and Text Toolkit report consistent counts.
 * Large inputs use the same word segmenter; a fast code-point path is used for
 * plain text without combining marks or emoji, where code points equal visible
 * graphemes.
 */
const URL_PATTERN = /https?:\/\/[^\s]+|www\.[^\s]+/giu;
const WORD_FALLBACK = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;
const URL_TOKEN = 'urltoken';
const COMBINING_MARK = /\p{M}/u;
const EMOJI_OR_REGIONAL = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u;

function hasComplexGraphemes(text: string): boolean {
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0;
    if (code < 0x300) continue;
    if (
      code === 0x200d ||
      code === 0xfe0f ||
      code === 0xfe0e ||
      (code >= 0x1f3fb && code <= 0x1f3ff) ||
      (code >= 0xe0020 && code <= 0xe007f) ||
      COMBINING_MARK.test(char) ||
      EMOJI_OR_REGIONAL.test(char)
    ) {
      return true;
    }
  }
  return false;
}

export function hasWordSegmenter(): boolean {
  return typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function';
}

function protectUrls(text: string): string {
  return text.replace(URL_PATTERN, ` ${URL_TOKEN} `);
}

/** Split text into word-like tokens; URLs are protected as one token. */
export function segmentWordTokens(text: string, protect = true): string[] {
  const prepared = protect ? protectUrls(text) : text;
  if (hasWordSegmenter()) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'word' });
    const tokens: string[] = [];
    for (const part of segmenter.segment(prepared)) {
      if (part.isWordLike) tokens.push(part.segment);
    }
    return tokens;
  }
  return prepared.match(WORD_FALLBACK) ?? [];
}

export function countWords(text: string, protect = true): number {
  const prepared = protect ? protectUrls(text) : text;
  if (hasWordSegmenter()) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'word' });
    let count = 0;
    for (const part of segmenter.segment(prepared)) {
      if (part.isWordLike) count += 1;
    }
    return count;
  }
  return prepared.match(WORD_FALLBACK)?.length ?? 0;
}

export function countCharacters(text: string): { characters: number; noSpaces: number } {
  if (hasWordSegmenter() && hasComplexGraphemes(text)) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    let characters = 0;
    let noSpaces = 0;
    for (const part of segmenter.segment(text)) {
      characters += 1;
      if (!/\s/u.test(part.segment)) noSpaces += 1;
    }
    return { characters, noSpaces };
  }
  let characters = 0;
  let noSpaces = 0;
  for (const char of text) {
    characters += 1;
    if (!/\s/u.test(char)) noSpaces += 1;
  }
  return { characters, noSpaces };
}

export { URL_TOKEN };
