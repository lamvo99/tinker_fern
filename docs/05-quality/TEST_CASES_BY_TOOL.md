# Test case index by tool

The detailed acceptance tests live in `04-tools/specs/*.md`. Test identifiers should follow `TOOLID-UNIT-###`, `TOOLID-E2E-###`, `TOOLID-A11Y-###`, and `TOOLID-PRIVACY-###`.

| Tool | Required test focus |
|---|---|
| json-formatter | parse errors, valid JSON types, semantic round-trip, download |
| text-toolkit | Unicode, line operations, deterministic dedupe, counts |
| text-diff | inserts/deletes, CRLF, large input, accessible labels |
| base64 | UTF-8, malformed padding, large payload, safe byte handling |
| qr-generator | payload escaping, capacity, SVG sanitization, real scan |
| password-generator | Web Crypto only, character set/length, no persistence/leak |
| uuid-generator | v4 bits, crypto fallback, count bounds |
| color-palette | deterministic modes, contrast formula, export |
| color-converter | ranges, shorthand, round-trip tolerance |
| percentage-calculator | formula cases, zero denominator, negative/decimal |
| date-calculator | leap year, timezone/DST, month-end clamp |
| unit-converter | standard factors, temperature affine formulas, binary/decimal units |
| image-compressor | type/size validation, MIME, transparency, memory, no upload |
| image-resizer | aspect ratio, bounds, crop/contain, output MIME |
| image-converter | encoder support, extension correctness, animation/SVG policy |
