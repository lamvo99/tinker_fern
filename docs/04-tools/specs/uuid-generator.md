# UUID Generator

## Metadata
- **ID:** `uuid-generator`
- **Category:** Developer
- **Input:** version and count
- **Output:** UUID strings
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Choose UUID v4 only for MVP; count 1–100; Generate, Copy all, Download TXT.
- Display one UUID per row with copy action; no storage of generated values.

## Logic and implementation notes
- Use `crypto.randomUUID()` when supported; otherwise generate RFC 4122/9562-compatible v4 using crypto.getRandomValues and set version/variant bits.
- Validate format; avoid non-cryptographic fallback.
- Generate count with safe upper bound.

## Acceptance test cases
1. UUID matches canonical v4 pattern and version nibble 4.
2. variant bits correct.
3. count bounds and invalid values.
4. fallback path tested with mocked random values.
5. copy/download exact lines.
6. no generated values persisted or sent.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
