# Password Generator

## Metadata
- **ID:** `password-generator`
- **Category:** Security
- **Input:** length and character options
- **Output:** random password
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Options length 8–128, uppercase/lowercase/numbers/symbols, exclude ambiguous, generate, copy, reveal/hide.
- Default 20 characters, all character groups enabled; require at least one selected group.
- Clear generated secret when leaving/reset; never show in recent history.

## Logic and implementation notes
- Use `crypto.getRandomValues` with rejection sampling for unbiased selection.
- Never use Math.random, date/time, seedable PRNG or server/API.
- Enforce min length sufficient for selected groups; guarantee one char from each selected group then fill uniformly and Fisher-Yates shuffle using crypto.
- Do not log, analytics-track, persist or include in URL.
- Warn clipboard may expose copied secret to OS clipboard history.

## Acceptance test cases
1. cryptographic API unavailable -> disable with explanation, never fallback to Math.random.
2. output length exact and selected charset respected.
3. each selected group present.
4. exclude ambiguous honored.
5. repeated generation changes output (probabilistic test not deterministic).
6. no secret in localStorage, console, URL, analytics or network.
7. copy/reveal/hide accessible.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
