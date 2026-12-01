# Date Calculator

## Metadata
- **ID:** `date-calculator`
- **Category:** Calculators
- **Input:** date(s), add/subtract amount
- **Output:** date difference or resulting date
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Tabs: Difference between dates; Add/subtract days/weeks/months.
- Use native date inputs; show inclusive/exclusive difference explanation; result and copy.

## Logic and implementation notes
- Treat input as calendar date without timezone conversion; parse `YYYY-MM-DD` into UTC date parts to avoid DST shift.
- Difference defaults absolute days; optionally show signed direction.
- Month addition clamps to last valid day (Jan 31 + 1 month -> Feb last day) and document behavior.
- Leap years and invalid dates validated.

## Acceptance test cases
1. same date -> 0 days.
2. one day apart -> 1.
3. leap day 2024-02-29 valid; 2023-02-29 invalid.
4. DST boundaries don't change date-only result.
5. month-end clamp tests.
6. reversed dates behavior matches signed/absolute mode.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
