# Percentage Calculator

## Metadata
- **ID:** `percentage-calculator`
- **Category:** Calculators
- **Input:** numeric values and operation
- **Output:** numeric result
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Three common modes: X% of Y; X is what percent of Y; percent change from A to B.
- Input labels update per mode; result with copy; explain formula inline.

## Logic and implementation notes
- Accept decimal dot in MVP; locale formatting for display only, internal parse invariant.
- Reject NaN/Infinity; handle zero denominator and percent change from zero explicitly.
- Keep full precision internally; display configurable max 6 decimals and trim trailing zeros.
- Negative values allowed for financial/temperature-like generic math only where formula meaningful; document.

## Acceptance test cases
1. 15% of 200 = 30.
2. 30 is 15% of 200.
3. change 100->120 = 20%; 120->100 = -16.666...%.
4. zero denominator shows meaningful error/undefined.
5. decimals, negative and very large values.
6. copy formatted result.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
