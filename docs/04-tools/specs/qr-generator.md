# QR Code Generator

## Metadata
- **ID:** `qr-generator`
- **Category:** Generators
- **Input:** URL/text/Wi-Fi details
- **Output:** QR image PNG or SVG
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Form modes URL/Text/Wi-Fi; preview panel; error correction setting only if supported; size selector.
- Download PNG/SVG (SVG must be generated as safe string, not injected as active HTML).
- Validate URL and Wi-Fi fields; never auto-connect or execute.

## Logic and implementation notes
- Generate QR entirely client-side using maintained library selected at implementation.
- Encode Wi-Fi standard payload with escaping for backslash, semicolon, comma, colon, quote.
- Set quiet zone/margin and minimum export resolution.
- Default output dark foreground/light background; contrast checker prevents indistinguishable colors.
- Do not store generated payload in analytics or URL.

## Acceptance test cases
1. valid URL/text generates scannable QR (manual test with scanner).
2. special characters in Wi-Fi SSID/password escaped correctly.
3. empty payload validation.
4. long payload shows capacity/error.
5. download PNG and SVG opens correctly.
6. generated SVG sanitization and no script/event attributes.
7. color combinations meet contrast/scan test.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
