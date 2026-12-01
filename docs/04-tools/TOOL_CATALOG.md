# Tool catalog and implementation order

| ID | Tool | Category | Core input/output | Complexity | Priority |
|---|---|---|---|---|---|
| json-formatter | JSON Formatter & Validator | Text & Data | JSON text -> formatted/minified JSON | Low | P0 |
| text-toolkit | Text Toolkit | Text & Data | text -> transformed text/counts | Low | P0 |
| text-diff | Text Diff Checker | Text & Data | two texts -> diff view | Medium | P0 |
| base64 | Base64 Encoder/Decoder | Developer | text/bytes -> Base64/text | Low | P0 |
| qr-generator | QR Code Generator | Generators | text/url/Wi-Fi fields -> PNG/SVG | Medium | P0 |
| password-generator | Password Generator | Security | options -> generated secret | Low | P0 |
| uuid-generator | UUID Generator | Developer | count/version -> UUID list | Low | P0 |
| color-palette | Color Palette Generator | Design | seed/color/mode -> palette | Medium | P0 |
| color-converter | Color Converter | Design | HEX/RGB/HSL -> conversions | Low | P0 |
| percentage-calculator | Percentage Calculator | Calculators | numeric operands -> result | Low | P0 |
| date-calculator | Date Calculator | Calculators | dates/units -> difference/addition | Medium | P0 |
| unit-converter | Unit Converter | Calculators | value/category/unit -> converted value | Medium | P0 |
| image-compressor | Image Compressor | Image | image -> compressed image | Medium | P1 |
| image-resizer | Image Resizer | Image | image/dimensions -> resized image | Medium | P1 |
| image-converter | Image Format Converter | Image | image/format -> converted image | Medium | P1 |

## Next-wave candidates (not MVP)
Favicon/App Icon Generator, PDF merge/split/rotate, Image Metadata Viewer/Remover, CSV/JSON/YAML converter, QR scanner (camera permission requires separate privacy UX), Social Media Image Resizer, Markdown preview.

## Dependency policy
- QR: select a maintained client-side QR library with SVG/canvas output; license and bundle review required.
- Diff: implement simple line diff or use small maintained library; test Unicode and large input.
- Image: use native Canvas/OffscreenCanvas where supported; fallback gracefully. Verify WebP/AVIF encoding support per browser before offering it.
- Unit conversion: use explicit conversion table with source/precision tests; avoid unreviewed dynamic unit parser.
- Password: use Web Crypto `crypto.getRandomValues`; never `Math.random`.
