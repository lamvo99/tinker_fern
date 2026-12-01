# Color Converter

## Metadata
- **ID:** `color-converter`
- **Category:** Design
- **Input:** HEX/RGB/HSL
- **Output:** equivalent color formats
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Input mode HEX/RGB/HSL; output all three formats; copy per field; color preview.
- Support HEX #RGB/#RRGGBB; alpha excluded in MVP unless fully implemented.

## Logic and implementation notes
- Validate ranges: RGB 0–255, HSL hue 0–360 and saturation/lightness 0–100.
- Normalize HEX lowercase or uppercase consistently (choose uppercase for display).
- Implement conversion with round-trip tolerance of 1 channel due to rounding.
- Never silently clamp invalid values; show validation.

## Acceptance test cases
1. primary/secondary/black/white known conversions.
2. HEX shorthand normalization.
3. boundary ranges accepted; out-of-range rejected.
4. round-trip RGB->HSL->RGB within +/-1.
5. copy output exact and preview matches.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
