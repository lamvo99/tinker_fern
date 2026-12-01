# Text Toolkit

## Metadata
- **ID:** `text-toolkit`
- **Category:** Text & Data
- **Input:** plain text
- **Output:** transformed text and counts
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- One text area; tabs/sections for Case, Cleanup, Lines, Counts.
- Operations: upper/lower/title/sentence case, trim lines, collapse repeated spaces, remove blank lines, sort lines, deduplicate lines, reverse lines, word/character/byte counts.
- Buttons copy/download/reset; transformation should preview result and preserve undo via original input.

## Logic and implementation notes
- Unicode-aware case conversion; title case must be documented as simple word-boundary logic, not linguistic NLP.
- Preserve line endings consistently as LF in output.
- Deduplicate exact lines by default; optional trim-before-dedupe.
- Sort locale-aware only when user selects locale; deterministic default codepoint/locale documented.
- Word count use Unicode whitespace tokenization; disclose approximation for languages without spaces.
- UTF-8 byte count via TextEncoder.

## Acceptance test cases
1. Empty input gives 0 counts and no exception.
2. Unicode accents, emoji and CJK count without corrupting text.
3. trim removes line-edge spaces only.
4. dedupe preserves first occurrence and order.
5. sort stable for equal lines.
6. byte count matches TextEncoder.
7. reset restores empty state; no data sent over network.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
