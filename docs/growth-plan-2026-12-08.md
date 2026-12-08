# Growth plan — phase 5 — 2026-12-08

## 1. What the live data says

Search Console (last 3 months, read live in Chrome on 2026-12-08):

| Metric | Value |
| --- | ---: |
| Clicks | 1 |
| Impressions | 110 |
| CTR | 0.9% |
| Average position | 48.7 |
| First click | `/guides/json-formatting-validation` |

Queries with impressions are still long-tail: `share percentage calculator`, `correct json format`, `color contrast`, `unix timestamp example`, `hex color palette generator`, `percent encoding javascript`, `url encode dash`. Most are answered by guides at positions 40–80, not by tool pages. The site is indexed and improving (88 → 110 impressions, 56.2 → 48.7 average), but it is not yet visible for head terms and has almost no backlinks or brand demand.

**Why users do not click yet:** they cannot see the site. At position 48 the result is on page 5. This is not a UI or speed problem. PageSpeed is 100 mobile and 100 desktop after the CSP fix. The blockers are query coverage, authority, and the absence of a compelling reason to choose TinkerFern over iLovePDF, Smallpdf, PDF24, TinyPNG, JSONFormatter, barcode.new or crontab.guru.

## 2. Competitor and Reddit research (qualitative)

Evidence reviewed in Chrome/Reddit and on competitor sites:

- **PDF page rotation is a repeated pain point.** Reddit threads in r/assholedesign, r/sysadmin, r/PDFgear and r/software complain that rotating, deleting or reordering a PDF page is paywalled or hidden. PDF24 and PDFTool offer it, but PDF24 is ad-supported and many alternatives upload the file. This is a clear privacy-first wedge.
- **Metadata removal is a recurring privacy request.** r/privacy and r/foss threads ask how to strip EXIF/GPS before posting photos. Answers are workarounds: screenshots, Signal, ExifTool, random apps. A simple browser-local viewer/remover with a clear before/after is useful and fits the brand.
- **PDF → JPG is high-demand but harder.** r/pdf and r/techsupport repeatedly ask for a quick PDF-to-image conversion without trials or uploads. Implementing it well needs PDF.js and careful memory handling; it is a phase-2 candidate, not a quick win.
- **Barcode demand is real but crowded.** Barcode.new offers a very broad offline generator with SVG/PNG/PDF. A small CODE128/EAN tool would not differentiate enough yet.
- **Favicon generation is crowded** by realfavicongenerator, favicon.io and many free tools. A basic converter is useful for internal links but not a traffic wedge.
- **PDFTool.org** already offers local merge/split/rotate/delete/OCR/sign and localizes its page. It is the closest privacy-first PDF competitor. We should not copy the whole suite; we should ship the missing local page-organization workflow and a stronger multilingual/privacy presentation.
- **iLovePDF/Smallpdf** win on breadth, brand and 20+ localized UIs. We cannot beat their catalog in one sprint; we can beat them on no-upload transparency and focused long-tail pages.
- **JSONFormatter** wins developer depth (tree/editor/converters) but is English-only. The new localized landing pages are a differentiator, but tool workbenches still need localization to convert those visitors.

## 3. Decision

Add a small number of **niche, privacy-sensitive tools** where upload-based competitors are weak, instead of more generic tools that every utility site already has.

### Implement now

1. **Organize PDF** — rotate individual/all pages, reorder, delete, and download a new PDF. Local with pdf-lib. Directly answers the Reddit paywall pain and extends Split/Merge.
2. **EXIF Metadata Viewer & Remover** — inspect camera/GPS metadata and download a metadata-stripped copy. Local with exifr + canvas; no upload. Strong privacy intent and a natural link to the image tools.
3. **Favicon Generator** — generate 16/32/48/180/192/512 PNGs plus a multi-size `.ico` and manifest/HTML snippet in a ZIP. Local, useful for the same developer/designer audience as the color and QR tools.

### Do not implement yet

- **PDF → JPG / OCR**: high value, but PDF.js/Tesseract bundles and memory testing need a dedicated sprint. Research is recorded; do not fake it.
- **HEIC**: codec licensing remains unresolved.
- **Barcode**: barcode.new already covers the long tail better; revisit only with a specific niche (e.g., GS1 labels).
- **Background remover / video tools**: model or codec weight, not local-first friendly in this phase.

### Content

- “How to rotate, reorder or delete PDF pages” (Organize PDF, Split PDF, Merge PDF).
- “Remove EXIF and GPS metadata before sharing a photo” (EXIF tool, image compressor, image converter).
- “What a favicon needs in 2026” (Favicon generator, image resizer, color tools).

Each guide should answer the searcher’s actual question, include limitations and link to at least three tools.

### SEO

- Add unique title/description/FAQ schema for each tool.
- Add internal links from the PDF guide, image guides, home use cases and private-tools hub.
- Add the tools and guides to the sitemap automatically through the registry/collection.
- Do not create doorway pages. Each tool must perform a real action and have a distinct limit/FAQ set.

## 4. Success metrics (next 28 days)

- Indexed URLs: 80 → 95+ after the new tools/guides.
- Impressions: 110 → 300+.
- At least one non-brand query with ≥10 impressions and average position ≤30.
- At least one click from a niche PDF/metadata query.
- No regression in Lighthouse (performance ≥90 mobile, accessibility 100) or axe.

## 5. Implementation order

1. Organize PDF logic/UI/tests.
2. EXIF viewer/remover logic/UI/tests.
3. Favicon generator logic/UI/tests.
4. Three guides + internal links.
5. Localized home counts/metadata update (33 tools → 36).
6. Full unit/E2E/a11y/responsive/Lighthouse, deploy, resubmit sitemap, verify live.

## 6. Implementation result (2026-12-08)

Shipped in commit `89a77da`:

- Organize PDF (rotate/reorder/delete), EXIF Metadata Viewer & Remover, Favicon Generator (ICO/PNG/manifest ZIP).
- PDF to JPG (96/150/300 DPI, JPG/PNG, range, ZIP) and PDF to Text (selectable text layer, markers, TXT).
- Guides: rotate/reorder/delete PDF pages, remove EXIF/GPS, favicon sizes, PDF to JPG, PDF to text/OCR.
- 38 tools, 22 guides, 94 pages / 90 indexable URLs.
- Verification: 253 unit tests, 342 Chromium E2E, 22 cross-browser passes / 3 offline skips, Lighthouse thresholds passed (99–100 performance), 0 production vulnerabilities.

Next decision point: use Search Console after 14 days to see whether `organize pdf`, `exif remover`, `favicon generator`, `pdf to jpg` and `pdf to text` earn impressions. OCR is the remaining local-first PDF gap, but it needs a WASM engine and a dedicated memory/quality sprint; do not add it until the PDF queries show demand.

