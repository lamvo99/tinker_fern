# Tool QA report — audit task T9.1

Date: 2026-12-02
Environment: Playwright Chromium headless, production `dist/` served by `astro preview`, viewport 1366×900 (unless noted).

Each row summarises the executed browser checks. Detailed assertions live in the named spec. Any failure would be logged as a bug; none remained at the final verification run recorded in `docs/audit-log.md`.

| Tool | Cases executed | Result | Spec |
| --- | --- | --- | --- |
| JSON Formatter | valid values/format/minify, trailing comma error with line+column keeps input, comments/single quotes rejected, Unicode, empty input, 1 MiB limit, copy, download, reset, Ctrl+Enter, indent preference | PASS | `json-formatter.spec.ts` |
| Text Toolkit | Vietnamese case conversion, counts, trim, collapse, remove blank, sort, dedupe order, reverse, copy/download, reset, use-as-input, empty state | PASS | `text-toolkit.spec.ts` |
| Word Counter | empty zero counts, live words/characters, 1 MiB under 300 ms (unit), paragraphs/lines/sentences, emoji grapheme, URL as one word, limits, custom limit, sample, copy, reset, .txt input | PASS | `word-counter.spec.ts` + `word-counter.test.ts` |
| Text Diff | identical → 0 changes, insert/delete/change, empty vs non-empty, CRLF note, Unicode, copy, swap, reset, line labels | PASS | `text-diff.spec.ts` |
| Base64 | exact UTF-8/Unicode vectors, `héllo €`, empty encode, malformed alphabet/padding, invalid UTF-8, large payload, copy, download, swap, reset | PASS | `base64.spec.ts` + `base64.test.ts` |
| QR Generator | URL/Text/Wi-Fi payloads, Wi-Fi escaping, PNG download decoded by jsQR to the exact payload, SVG download, low-contrast block, invalid URL, capacity error, reset | PASS | `qr-generator.spec.ts` + `qr.test.ts` |
| Password Generator | length/groups guarantee, 1000-value uniqueness and crypto source (unit), options, exclusion, reveal/copy/regenerate, reset, no storage/URL leak | PASS | `password-generator.spec.ts` + `password.test.ts` |
| UUID Generator | canonical v4 pattern and variant bits, count bounds 0/101, 100 unique, copy one/all, TXT download, no persistence | PASS | `uuid-generator.spec.ts` + `uuid.test.ts` |
| Color Palette | determinism, 3–8 bounds, contrast 21:1 black/white, HEX copy, CSS/JSON export, invalid seed, reset | PASS | `color-palette.spec.ts` + `color.test.ts` |
| Color Converter | #3157D5 ↔ RGB ↔ HSL within ±1, shorthand, range rejection, alpha rejection, copy, reset | PASS | `color-converter.spec.ts` + `color-converter.test.ts` |
| Percentage | 15% of 200 = 30, 30 is 15% of 200, 100→120 = +20%, 120→100 = −16.666667%, zero denominator undefined, decimals/negatives, reset | PASS | `percentage-calculator.spec.ts` + `percentage.test.ts` |
| Date Calculator | 2026-01-01→2026-12-31 = 364 exclusive, 2028-02-28 +1 day = leap day, 2026-01-31 +1 month clamps to Feb 28, reversed dates, DST safety, reset | PASS | `date-calculator.spec.ts` + `date.test.ts` |
| Unit Converter | 1 in = 2.54 cm, 1 mile = 1.609344 km, 0/100 °C ↔ °F, absolute zero rejection, 1 GB = 1000 MB, 1 GiB = 1024 MiB, swap, invalid input, reset | PASS | `unit-converter.spec.ts` + `units.test.ts` |
| Image Compressor | valid PNG/JPEG, corrupt/renamed file rejection, >20 MiB limit (unit validation), transparent→JPEG background, PNG-larger warning, output PNG signature, reset | PASS | `image-compressor.spec.ts` + `image.test.ts` |
| Image Resizer | exact 200×100 output, aspect lock, contain/cover, presets, invalid dimensions, pixel limit, PNG signature, reset | PASS | `image-resizer.spec.ts` + `image.test.ts` |
| Image Format Converter | PNG→JPEG and JPEG→PNG magic bytes, actual MIME shown, SVG/corrupt rejection, transparency background, reset | PASS | `image-converter.spec.ts` + `image.test.ts` |

## Cross-cutting checks

- Network sentinel for every tool: no request URL/body contains the marker, no POST/PUT, no cross-origin request (`privacy.spec.ts`).
- Accessibility: axe scans on every route and tool page; 0 serious/critical violations; keyboard focus test.
- Responsive: 320/390/768/1366/1920 no horizontal overflow; all tool pages at 320 px.
- Offline: cached JSON tool works offline in Chromium; uncached route falls back to `/offline`. Firefox/WebKit offline reload limitation recorded (T9.2).
- Console/runtime: no console errors, page errors or failed same-origin requests on all 40 routes.

## Known gaps

- Physical QR scan with a phone is still required; automated decode verifies the payload but not print/scan optics.
- Manual screen-reader pass (NVDA/VoiceOver) is not available in this environment.
- Firefox/WebKit run the cross-browser smoke suite, not the full 147-test Chromium suite.
