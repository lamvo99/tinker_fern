# Unit Converter

## Metadata
- **ID:** `unit-converter`
- **Category:** Calculators
- **Input:** value/category/from/to
- **Output:** converted value
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Categories: length, mass, temperature, area, volume, data storage, speed.
- Category selector, value input, from/to selectors, swap, result/copy.
- Show unit symbols and conversion formula/reference where helpful.

## Logic and implementation notes
- Explicit tested conversion table; SI base units internally.
- Temperature uses affine conversions, not simple ratio.
- Data units distinguish decimal (kB=1000) vs binary (KiB=1024) explicitly.
- Preserve precision; round display only.
- Unsupported category/unit combinations blocked.

## Acceptance test cases
1. known length/mass conversions.
2. C/F/K known values including absolute zero bounds.
3. decimal vs binary bytes tests.
4. swap is inverse within tolerance.
5. invalid/overflow input handled.
6. values at zero and negative where valid.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
