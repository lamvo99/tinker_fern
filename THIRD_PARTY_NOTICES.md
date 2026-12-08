# Third-party notices

All runtime dependencies are browser-compatible and pinned in `package-lock.json`. No GPL/AGPL dependency is used.

| Package                | Version | License      | Use                                                        |
| ---------------------- | ------- | ------------ | ---------------------------------------------------------- |
| `qrcode`               | 1.5.4   | MIT          | QR matrix generation only; SVG/PNG rendering is custom     |
| `pdf-lib`              | 1.17.1  | MIT          | Client-side JPG→PDF creation and PDF merging               |
| `spark-md5`            | 3.0.2   | MIT          | MD5 legacy checksum in the hash generator                  |
| `fflate`               | 0.8.3   | MIT          | Client-side ZIP creation for the batch image compressor    |
| `yaml`                 | 2.9.1   | ISC          | JSON↔YAML parsing/serialization in the browser             |
| `pdfjs-dist`           | 4.10.38 | Apache-2.0   | PDF rendering and text extraction (local PDF tools)         |
| `diff`                 | 8.0.4   | BSD-3-Clause | Line diff in the text-diff tool (lazy tool chunk)          |
| `astro`                | 5.16.5  | MIT          | Static site framework                                      |
| `sharp`                | 0.35.6  | Apache-2.0   | Build-time Open Graph PNG generation only (dev dependency) |
| `lighthouse`           | 12.8.2  | Apache-2.0   | Development performance audit only (dev dependency)        |
| `jsqr`                 | 1.4.0   | Apache-2.0   | Test-only QR decoding (dev dependency)                     |
| `pngjs`                | 7.0.0   | MIT          | Test-only PNG decoding (dev dependency)                    |
| `@axe-core/playwright` | 4.10.2  | MPL-2.0      | Test-only accessibility scans                              |
| `@playwright/test`     | 1.57.0  | Apache-2.0   | Test-only browser automation                               |
| `vitest`               | 4.0.15  | MIT          | Test-only unit runner                                      |

Lucide-derived icon geometry is ISC licensed and embedded as small path data in `src/components/ui/Icon.astro`.

WASM image codecs (`@jsquash/*`, libheif) are **not** included; their licenses require owner approval before F1/F2/N3 work.
