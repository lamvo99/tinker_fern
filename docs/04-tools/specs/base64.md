# Base64 Encoder / Decoder

## Metadata
- **ID:** `base64`
- **Category:** Developer
- **Input:** text or UTF-8 text
- **Output:** Base64 or decoded text
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Mode toggle Encode/Decode; input/output; Copy, Download, Swap/Clear.
- Explain text mode uses UTF-8; binary/file mode excluded from MVP unless separately designed.

## Logic and implementation notes
- Encode with TextEncoder and base64 conversion in chunks to avoid argument stack limits.
- Decode strictly: validate alphabet/padding; reject malformed sequences.
- Decode bytes with TextDecoder fatal mode for invalid UTF-8 and offer byte output only if implemented.
- Avoid `btoa` direct on non-Latin-1 strings.

## Acceptance test cases
1. ASCII round-trip.
2. Vietnamese/Unicode round-trip via UTF-8.
3. empty string.
4. invalid alphabet/padding rejected.
5. large text handled without stack overflow.
6. copy output exact.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
