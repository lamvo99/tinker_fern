# Color Palette Generator

## Metadata
- **ID:** `color-palette`
- **Category:** Design
- **Input:** seed color/mode
- **Output:** palette swatches and values
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Seed color input HEX plus native color picker; modes analogous/complementary/triadic/monochromatic; palette count 3–8.
- Swatches show HEX and copy; contrast preview for text/background pairs; export CSS variables/JSON.
- Keyboard navigation and non-color labels.

## Logic and implementation notes
- Convert color to HSL or OKLCH using tested library/pure utility; generate deterministic palette from seed and mode.
- Clamp gamut and output valid HEX; do not claim perceptual uniformity unless using correct color space.
- Contrast ratio formula WCAG relative luminance; report AA for normal/large text accurately.
- User may change seed; preserve palette only in current session unless favorite feature explicitly saves palette.

## Acceptance test cases
1. valid 3/6 digit HEX accepted and normalized.
2. invalid color rejected.
3. palette count bounds.
4. same seed/mode yields deterministic values.
5. contrast ratio known test pairs (black/white 21:1).
6. CSS/JSON export valid.
7. swatches readable with labels; not color-only.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
