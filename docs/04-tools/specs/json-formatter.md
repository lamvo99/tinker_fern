# JSON Formatter & Validator

## Metadata
- **ID:** `json-formatter`
- **Category:** Text & Data
- **Input:** JSON text
- **Output:** formatted or minified JSON
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Large text editor area with Format, Minify, Validate, Copy, Download `.json`, Clear.
- Show parse error with line/column when available; do not lose original input.
- Optional indent selector: 2 spaces / 4 spaces / tabs.
- Output rendered as text/code, never HTML.

## Logic and implementation notes
- Parse using `JSON.parse`; format using `JSON.stringify(value, null, indent)`.
- Preserve JSON semantic values; note JSON stringify may normalize whitespace/order but not intentionally reorder keys.
- Reject trailing commas, comments and invalid JSON with actionable error.
- Empty input does not run. Max text default 1 MiB; warn above 256 KiB.
- Minify by stringify compact. Download UTF-8 with application/json.

## Acceptance test cases
1. valid object/array/string/number/boolean/null parse and format.
2. invalid syntax reports error and keeps input.
3. trailing comma and comment rejected.
4. Unicode and escaped newline preserved.
5. format then minify yields equivalent parsed value.
6. copy/download produce exact output.
7. 1 MiB input does not freeze UI beyond budget; if worker used verify response.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
