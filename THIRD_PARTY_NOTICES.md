# Third-party notices

All runtime dependencies are browser-compatible and pinned in `package-lock.json`. No GPL/AGPL dependency is used.

| Package                | Version | License      | Use                                                                                               |
| ---------------------- | ------- | ------------ | ------------------------------------------------------------------------------------------------- |
| `qrcode`               | 1.5.4   | MIT          | QR matrix generation only; SVG/PNG rendering is custom                                            |
| `pdf-lib`              | 1.17.1  | MIT          | Client-side JPG→PDF creation and PDF merging                                                      |
| `spark-md5`            | 3.0.2   | MIT          | MD5 legacy checksum in the hash generator                                                         |
| `fflate`               | 0.8.3   | MIT          | Client-side ZIP creation for image pipeline and QR CSV batch output                               |
| `yaml`                 | 2.9.1   | ISC          | JSON↔YAML parsing/serialization in the browser                                                    |
| `pdfjs-dist`           | 4.10.38 | Apache-2.0   | PDF rendering and text extraction (local PDF tools)                                               |
| `diff`                 | 8.0.4   | BSD-3-Clause | Line/word/character diff in the text-diff tool (lazy tool chunk)                                  |
| `jsqr`                 | 1.4.0   | Apache-2.0   | Local QR image decoding in the QR generator (runtime dependency, lazy-loaded with the tool chunk) |
| `astro`                | 5.16.5  | MIT          | Static site framework                                                                             |
| `sharp`                | 0.35.6  | Apache-2.0   | Build-time Open Graph PNG generation only (dev dependency)                                        |
| `lighthouse`           | 12.8.2  | Apache-2.0   | Development performance audit only (dev dependency)                                               |
| `pngjs`                | 7.0.0   | MIT          | Test-only PNG decoding (dev dependency)                                                           |
| `@axe-core/playwright` | 4.10.2  | MPL-2.0      | Test-only accessibility scans                                                                     |
| `@playwright/test`     | 1.57.0  | Apache-2.0   | Test-only browser automation                                                                      |
| `vitest`               | 4.0.15  | MIT          | Test-only unit runner                                                                             |

Lucide-derived icon geometry is ISC licensed and embedded as small path data in `src/components/ui/Icon.astro`.

WASM image codecs (`@jsquash/*`, libheif) are **not** included. Phase 4 research notes are in `docs/PHASE4-RESEARCH-2026-12-17.md`: libheif/libde265 are LGPL-3.0 and would need separate unmodified WASM assets plus license/source notices before use; Tesseract.js/Tesseract data are Apache-2.0; qpdf is Apache-2.0 (verify version before shipping). No Phase 4 codec dependency is bundled yet.
