# Audit execution log — tinkerfern.work

Started: 2026-12-02
Source backlog: `docs/AUDIT-TASKS.md`

This log records verified facts, implemented work, commands and actual results. Findings that differ from the original audit are corrected here instead of being assumed.

## Baseline (before changes)

| Check | Actual result |
| --- | --- |
| Framework | Astro 5.16.5, static output |
| Build | 39 HTML pages |
| Unit tests | 16 files, 138 assertions — PASS |
| E2E suite | 136 Chromium tests — PASS |
| Guides | **6**, not 3 (the audit saw an older live deployment) |
| robots.txt | Existed and returned 200; referenced `/sitemap-index.xml` |
| sitemap.xml | 404 live; sitemap-index worked |
| /search robots | `noindex, follow` already present |
| 404 | Real HTTP 404 already |
| Host conflict | Confirmed: apex 308 → www, while canonical/OG used apex |
| Metadata | 32 seo-lint failures (title/description lengths, 404 canonical edge) |
| OG images | One shared `og-default.png` |
| Analytics / ads | None configured |
| App listings / CTA | 0 verified / none |
| Live /tools and /tools/ | Both return 200 (duplicate URL) |

## T0.1 — Repo survey and site map

- **Status:** PASS
- **Files:** `docs/SITE-MAP.md`, `docs/AUDIT-TASKS.md`, `docs/OWNER-TODO.md`
- **Verification:** build produced 39 HTML pages; route table matched output at the time. Updated later to 40 after N1.
- **Notes:** live site is on Vercel. Apex→www redirect conflicts with canonical apex; recorded in `docs/HOSTING.md` and `docs/OWNER-TODO.md`.

## T0.2 — Test suite and baseline

- **Status:** PASS (with documented environment limitations)
- **Implemented:**
  - `scripts/seo-lint.mjs` — one H1, title ≤ 60, description 110–160, canonical host/path, OG/Twitter, unique metadata, JSON-LD parse, image alt, no non-canonical host.
  - `scripts/check-links.mjs` — resolves every internal href/src and enforces ≥ 3 inbound links for indexable pages.
  - `scripts/check-sitemap.mjs` — exact indexable route set, canonical match, lastmod, no noindex URLs; optional preview fetch.
  - `scripts/check-host.mjs` — canonical host consistency and robots/sitemap/noindex alignment.
  - `scripts/lighthouse.mjs` — five-URL mobile Lighthouse baseline/gate on system Chrome.
  - Playwright projects: chromium (full suite), firefox, webkit, Pixel 7, iPhone 14 (cross-browser smoke suite).
- **Commands:** `npm run build && npm run seo:lint && npm run check:links && npm run check:sitemap && npm run check:host && npm run check:ads`
- **Actual result:** all static checks PASS; 36 indexable URLs. Lighthouse final: home 92/100/100/100, tools 100/98/100/100, JSON 98/100/100/100, image compressor 97/100/100/100, guide 100/100/100/100; thresholds passed.
- **Limitation:** Firefox/WebKit offline reload via `context.setOffline` is unreliable in this environment (Firefox does not serve the cached navigation; WebKit crashes). Offline is verified on Chromium and the limitation is marked skipped, not passed.

## T0.3 — Shared registry

- **Status:** PARTIAL → strengthened
- **Implemented:** `reviewedAt`, `relatedGuides`, `relatedApps` in the tool registry; guide `draft` status filtered from pages/index/footer/search/sitemap; build-time validation for dates/arrays; tests assert guide references exist.
- **Not fully implemented:** a destructive “add fake tool, rebuild, revert” integration script was not added. Public surfaces already derive from `PUBLISHED_TOOLS`/guide collections, and unit/E2E tests verify count propagation.

## T1.1 — Host and redirects

- **Status:** CODE PASS / LIVE BLOCKED (owner)
- **Implemented:** single `SITE_URL` drives canonical, OG, sitemap, robots; internal links stay root-relative; `vercel.json` sets `trailingSlash:false` and 301s `/:path+/`; `check-host` fails on `www`/apex mismatch.
- **Live blocker:** `tinkerfern.work` still 308s to `www.tinkerfern.work`. Owner must flip the Vercel primary domain (or choose www and rebuild). See `docs/HOSTING.md`.

## T1.2 — robots.txt and sitemap.xml

- **Status:** PASS
- **Implemented:** removed the sitemap integration; added `src/pages/sitemap.xml.ts` generated from the registry/guides with real `lastmod` and indexable-only routes; robots points to `/sitemap.xml`; `/search` remains noindex (not Disallow).
- **Verification:** `sitemap.xml` 36 URLs, valid XML, all have lastmod, canonical self-match; `/apps`, `/search`, `/offline`, `/404` excluded.

## T1.3 — Titles and descriptions

- **Status:** PASS
- **Implemented:** rewrote home/tools/guide/tool titles and descriptions; added guide `seoTitle`; category `seoDescription`; enforced by seo-lint.
- **Verification:** `npm run seo:lint` — 40 pages, 0 errors. No duplicate titles/descriptions.

## T1.4 — Per-page OG images

- **Status:** PASS
- **Implemented:** `src/pages/og/[slug].png.ts` with sharp; 29 unique 1200×630 PNGs for 16 tools, 7 categories, 6 guides. Tool/category/guide pages reference their own image and alt.
- **Verification:** generated images exist in `dist/og/`; SEO spec checks uniqueness and file existence. Sample visual review completed.

## T1.5 — Structured data

- **Status:** PASS
- **Implemented:** home WebSite + Organization; tool WebApplication with category-specific applicationCategory, operating system, browser requirements, free offer; FAQPage; BreadcrumbList; Article with datePublished/dateModified/image.
- **Verification:** JSON-LD parses; matches visible content; no ratings/reviews.

## T1.6 — Thin pages, 404, search

- **Status:** PASS
- **Implemented:** `/apps` noindex while `VERIFIED_APPS` is empty and hidden from header/footer; `/search` noindex; 404 noindex with real 404; sitemap excludes all noindex pages.
- **Verification:** `check-host` and seo checks.

## T1.7 — Favicon, manifest, headers, cache

- **Status:** PARTIAL
- **Implemented:** `favicon.ico` + SVG + 180×180 apple touch icon; manifest unchanged; Vercel and `_headers` security headers; CSP Report-Only; immutable hashed assets; service worker no-cache.
- **Not verified:** live host headers (deployment not performed). Vercel’s live response currently only shows HSTS from the platform, so the owner must deploy `vercel.json` and re-check with securityheaders.com.

## T1.8 — Duplicate content and internal links

- **Status:** PASS
- **Implemented:** tool Privacy block reduced to 1–2 sentences + policy link; “Read the guide” block on mapped tools; guide links in footer; related tools now 4 (explicit + same category + popular fill); inbound-link checker.
- **Verification:** `check-links` passes with ≥ 3 inbound links per indexable page.

## T2.1 — Privacy analytics and events

- **Status:** PASS (wrapper disabled by default; vendor not selected)
- **Implemented:** `src/lib/analytics.ts`: event/property allowlists, DNT/GPC opt-out, numeric/string sanitisation, no-op unless `PUBLIC_ANALYTICS_ENABLED=true` and an endpoint is configured. Instruments tool_view/start/success/error, result_copy/download, related_click, search_used.
- **Verification:** unit tests prove content-like properties are dropped and unknown events rejected; privacy E2E still sees no content requests. Real vendor activation is owner-blocked.

## T2.2 — Search Console / Bing

- **Status:** BLOCKED (owner tokens/property access)
- **Owner checklist:** `docs/OWNER-TODO.md`.

## T2.3 — Real Core Web Vitals

- **Status:** PENDING
- **Note:** a privacy wrapper exists, but no owner-selected endpoint is configured, so field RUM is not enabled. Synthetic Lighthouse/local metrics are reported instead.

## T3.1 — Privacy copy and consent

- **Status:** PARTIAL (ads disabled)
- **Implemented:** privacy copy distinguishes browser-local content from future analytics/ads; footer “Privacy and cookie settings” dialog; analytics wrapper opt-out.
- **Not implemented:** CMP/Consent Mode v2 and ad-partner documentation require an ad network decision; no ad script is loaded.

## T3.2 — AdSlot component

- **Status:** PENDING (ads are off; no publisher ID)
- **Reason:** rendering ad slots without an ad network would be placeholder functionality. `ADS_ENABLED` is not enabled and no ad script is loaded.

## T3.3 — ads.txt

- **Status:** PASS (no ads)
- **Implemented:** `public/ads.txt` with no seller lines; `scripts/check-ads.mjs` fails if `ADS_ENABLED=true` with placeholder/malformed lines, and fails if seller lines exist while ads are disabled.

## T3.4 — Ad readiness report

- **Status:** PASS (report generated; thresholds not met)
- **File:** `docs/ADS-READINESS.md`
- **Actual:** 16 live tools, 6 guides, 4 noindex pages. Below the 30 tools / 15 guides guideline. No ads should be submitted yet.

## T4.1 — App model and detail page

- **Status:** PARTIAL / BLOCKED (owner data)
- **Implemented:** expanded `AppEntry` schema with required verified fields, HTTPS downloads per platform, screenshots/alt, features, data handling, verification date; build throws for invalid verified entries; `/apps` noindex and hidden while empty; detail route uses new fields.
- **Verification:** unit tests for valid/invalid fixtures.

## T4.2 — Contextual app CTA

- **Status:** PARTIAL / BLOCKED (no verified app)
- **Implemented:** pure platform detection (desktop/Android/iOS), CTA eligibility, per-platform HTTPS URL and UTM construction, labels; unit tests.
- **Not implemented:** visible AppCta component because rendering an app CTA without verified app data would be fabricated. No production app references are set.

## T4.3 / T4.4 — App touchpoints / PWA install prompt

- **Status:** PENDING (T4.3 depends on T4.1 data). T4.4 basic PWA install works; a custom install prompt was not added.

## T5.0 — Visual baseline

- **Status:** PASS
- **Implemented:** `scripts/capture-baseline.mjs`; captured 240 full-page JPEGs (40 routes × 390/768/1440 × light/dark) in `docs/baseline/screens/`. Existing QA screenshots remain in `docs/qa/screenshots/`.
- **Note:** baseline image folder is gitignored due size (≈48 MB); it remains available locally for review. Full QA screenshots are regenerated by the responsive spec.

## T5.1 — Home page

- **Status:** PASS
- **Implemented:** keyword home title, 12 popular tools (including images/calculators), Quick start chips with distinct task labels, 3-column use-case block, guides, local-processing benefits.
- **Verification:** SEO lint and link check; screenshot review.

## T5.2 — Tool page layout and states

- **Status:** PARTIAL
- **Implemented:** duplicate Local-processing badge reduced to one on tool pages; workbench `data-state` (empty/processing/success/error) driven by status; Ctrl/Cmd+Enter runs the primary action; remembered preferences for JSON indent, QR size/EC, image compressor quality/format; word-counter empty/success states; JSON/text output hidden until a result.
- **Not implemented:** universal sample loader, next-step handoff, sticky mobile action bar, preference coverage for every tool, focus-on-error. These remain backlog.

## T5.3 — Mobile and touch

- **Status:** PARTIAL
- **Implemented:** 16px input font under 768px (prevents iOS zoom), existing 44px buttons/dropzone, 320/390 overflow tests, drag/drop and paste-friendly file input.
- **Not implemented:** explicit clipboard image paste handler for all image tools.

## T5.4 — Accessibility

- **Status:** PASS (automated) / PARTIAL (manual)
- **Implemented:** axe scans every template, visible focus, labels, contrast, reduced motion, dropzone keyboard input, quality range `aria-valuetext`, footer settings dialog focus handling.
- **Verification:** axe full suite pending in final run; manual screen-reader still NOT VERIFIED.

## T5.5 — Search

- **Status:** PASS
- **Implemented:** 150 ms debounce, match highlighting with `<mark>`, keyword matching from registry, ↑/↓/Enter/Escape navigation, empty-state “Request a tool” link, noindex retained.
- **Verification:** search E2E (including hostile query).

## T5.6 — Dark mode

- **Status:** PASS (already existed; verified)
- No new work needed; theme toggle persists and respects system preference.

## N1 — Word Counter & Character Counter

- **Status:** PASS
- **Files:** `src/tools/word-counter/` (logic, UI, main), registry entry, unit/E2E tests.
- **Features:** grapheme characters / no-spaces, words (Intl.Segmenter + URL protection; fast path for >50 KB), sentences, paragraphs, lines, reading/speaking time, longest/average word, top keywords, X/SMS/meta/custom limits, live counts, copy summary, sample, .txt load.
- **Verification:** 12 unit tests including 1 MiB under 300 ms (fast path), 6 E2E tests.
- **SEO:** title/description, 5 FAQs, limits, related tools, sitemap/category/search integration, unique OG image.

## T9.1 — Full 15-tool functional sweep

- **Status:** PASS
- **Final run:** Chromium-only suite = **150 passed**; full multi-project run = **167 passed, 3 skipped, 0 failed**; unit = **171 passed / 20 files**; axe = **29 passed**.
- Existing Chromium E2E covers all tools plus the new word counter. QR downloaded PNG is decoded with jsQR to verify the exact payload; added date/base64/unit/password/word-counter cases.
- **Skip reason:** offline reload on Firefox/WebKit is unreliable in this environment; Chromium offline (desktop and Pixel 7) passes.

## T9.2 — Cross-browser/mobile/offline

- **Status:** PARTIAL
- **Implemented:** Firefox, WebKit, Pixel 7, iPhone 14 projects running a 5-test smoke suite (home/tools/JSON, text/percentage, QR download, offline where reliable, overflow).
- **Limitation:** offline reload skipped on non-Chromium (environment issue, see T0.2).

## T9.3 — Release checklist

- **Status:** PENDING final verification and deployment.
- See `docs/RELEASE_REPORT.md` and `docs/OWNER-TODO.md`.

## Sprint 2 — tools, content and UI (2026-12-03)

### N4 — JPG to PDF and Merge PDF

- **Status:** PASS
- **Files:** `src/lib/pdf.ts`, `src/tools/pdf/`, registry entries, unit and E2E specs.
- **Features:** image PDFs with A4/Letter/fit-to-image, auto/portrait/landscape, none/small/large margins, contain/cover, reorder and 90° rotation; merge up to 20 PDFs with order controls and encrypted/corrupt-file rejection. `pdf-lib` (MIT) is bundled; processing stays in the tab.
- **Verification:** unit tests cover placement maths, fit mode, merge order and corrupt input; E2E downloads both outputs and reads the PDFs back with `pdf-lib` (5 pages after merging 2 + 3).

### N5 — JSON ↔ CSV

- **Status:** PASS
- **Files:** `src/lib/json-csv.ts`, `src/tools/json-csv/`, unit and E2E specs.
- **Features:** union headers, nested-object flattening with a depth cap, RFC 4180 quoting, delimiter choice, LF/CRLF, optional UTF-8 BOM, formula protection; CSV parser handles quoted commas/newlines/doubled quotes, header mode, delimiter detection and opt-in type inference.
- **Verification:** 8 unit tests and 6 E2E tests, including clipboard and invalid input.

### N6–N9 — URL, Unix time, JWT and hash tools

- **Status:** PASS
- **N6 URL encoder/decoder:** encode/decode component and full URL, query parser, UTF-8 handling, explicit error states.
- **N7 Unix timestamp converter:** seconds/milliseconds, ISO/local output, IANA-zone wall-clock input, DST-aware reverse conversion.
- **N8 JWT decoder:** local header/payload decode, claim display, expiry status, optional HMAC verification without transmitting the token.
- **N9 Hash generator:** MD5, SHA-1, SHA-256, SHA-384, SHA-512, text or file input, hex/Base64 output.
- **Verification:** dedicated unit and E2E specs; all tool pages are registry-driven (index, category, search, sitemap, OG image).

### F1 — Image compressor target size

- **Status:** PARTIAL
- **Implemented:** JPEG/WebP target-size mode with an eight-step quality search, explicit “target not reached” warning, and the existing honest “output is larger” state. PNG remains lossless and target size is disabled.
- **Not implemented:** batch/ZIP, Web Workers, AVIF/HEIC, WASM codecs. These need codec licensing and a larger UI; they are not silently claimed.

### F3 — JSON formatter

- **Status:** PASS (except worker)
- **Implemented:** 10 MiB limit with 2 MiB warning, recursive key sorting (opt-in), tree view with per-path copy, jump-to-error cursor, conservative “suggest fix” for trailing commas and comments, keyboard run.
- **Not implemented:** Web Worker and CodeMirror; parsing remains synchronous. The tree is capped at 2,000 nodes to protect the main thread.

### F4 — Text Toolkit intent pages

- **Status:** PASS
- **Implemented:** `/tools/case-converter`, `/tools/remove-duplicate-lines`, `/tools/sort-lines`, `/tools/remove-extra-spaces` share one engine but have distinct copy, FAQs and presets. Text Toolkit links to them and keeps its combined workflow.
- **Verification:** shared E2E spec covers each preset and reset state; registry test maps the tools to their unit/E2E files.

### C1 — Content expansion

- **Status:** PARTIAL (12 of 15 guides)
- **Added:** Unix timestamps, JWT structure, CSV vs JSON, images to PDF, URL encoding and hash functions. Each is original, links to at least three tools and is referenced from at least three tool pages.
- **Also added:** `/rss.xml` feed, RSS discovery link, previous/next guide navigation and same-category recommendations.
- **Verification:** `seo:lint` passes with 58 pages; guide E2E checks listing, filtering, pagination and feed contents; axe passes for all guide routes (including syntax-highlighted code after switching to the high-contrast Shiki theme).

### Test infrastructure

- Playwright now serves `dist/` through `scripts/serve-dist.mjs` instead of `astro preview`. This removes a framework-preview startup dependency and exercises the exact static files that deploy. `npm run preview:dist` exposes the same server locally.

## Remaining backlog

- F1 batch/ZIP, Web Worker pool and WASM codecs; F2 HEIC/AVIF batch.
- F5 calculator extras and F6 IndexedDB handoff.
- N3 HEIC (license decision) and C1's last three guides.
- C2 intent pages only where a preset genuinely differs; C3 localisation after Search Console data; C4 owner distribution.
- T3.1 CMP/consent and T3.2 AdSlot (publisher decision); T4.2 visible app CTA (verified app data).
- T5.3 clipboard image paste; manual screen-reader and physical-device checks.
- Owner: canonical host, contact email, legal identity/review, app metadata, analytics vendor, ad publisher ID, Search Console/Bing tokens, codec licenses.

## Sprint 2 verification (2026-12-03)

| Check | Result |
| --- | --- |
| Build | 58 HTML pages, 54 indexable URLs |
| Unit | 215 passed / 26 files |
| Chromium E2E | 242 passed |
| Cross-browser smoke | 22 passed, 3 skipped (offline on non-Chromium) |
| Accessibility | 52 passed; zero serious/critical axe violations |
| Lighthouse | Thresholds passed; home/tools/JSON/guide accessibility 100, image compressor 100 |
| Static checks | seo-lint, links, sitemap, host and ads checks passed |
| Type check | 0 errors |
| Lint / format | Passed |
| Dependency audit | 0 production vulnerabilities |
| Release gate | Expected owner block: PUBLIC_CONTACT_EMAIL missing |

New guides: unix-timestamps-explained, jwt-structure-common-mistakes, csv-vs-json, images-to-pdf-guide, url-encoding-explained, hash-functions-explained.



## Sprint 3 — growth audit and new intents (2026-12-07)

- **Live data:** Search Console shows 0 clicks, 88 impressions, 0% CTR and average position 56.2 over the previous 3 months; 43 pages indexed and 54 known at the time of the audit. Mobile accounts for 79 of 88 impressions. Full evidence is in docs/growth-audit-2026-12-07.md.
- **PageSpeed:** desktop 100/96/100/100 and mobile 100/100/96/100. The only best-practices warning was upgrade-insecure-requests inside a report-only CSP; removed from ercel.json and public/_headers.
- **New tools:** Split PDF, Color Contrast Checker, Image to Base64 and Batch Image Compressor (32 total). UUID generator now supports v7 as well as v4.
- **New intent pages:** /tools/image-compressor/100kb, /200kb, /500kb, each with a configured target and unique content.
- **New hub:** /private-tools, explaining and proving local processing, linked from the home page and footer.
- **New guides:** Base64 explained, UUID v4 vs v7, split and merge PDFs (15 total).
- **Metadata tuned to observed queries:** correct JSON format, URL encoding dash, share percentage calculator, colour contrast, UUID v7.
- **Tests:** unit, browser, accessibility, privacy, responsive and Lighthouse gates are rerun after the changes; final counts are recorded below.





### Sprint 3 verification

| Check | Result |
| --- | --- |
| Build | 69 HTML pages, 65 indexable URLs |
| Unit | 233 passed / 29 files |
| Chromium E2E | 270 passed (includes 60 axe checks) |
| Cross-browser smoke | 22 passed, 3 skipped |
| Lighthouse | Thresholds passed; home 100/100/100/100 |
| Static checks | SEO, links, sitemap, host, ads passed |
| Type check / lint / format | Passed |
| Release gate | Only PUBLIC_CONTACT_EMAIL missing |



## Sprint 4 — internationalization and next feature layer (2026-12-08)

- **Localized homes:** 12 new languages — Spanish, Portuguese, French, German, Italian, Russian, Indonesian, Japanese, Korean, Simplified Chinese, Arabic (RTL), Vietnamese. Each has translated title/description/H1/benefits/privacy copy/FAQs, localized chrome and footer.
- **SEO:** reciprocal hreflang cluster with x-default, localized canonical/OG locale, xhtml:link alternates in the sitemap, native-name language links on every page.
- **New tool:** JSON ? YAML converter with validation, indentation control, swap and local processing (33 tools).
- **New guides:** YAML vs JSON, and password length (17 guides).
- **Checks:** unit tests assert dictionary completeness/metadata; Playwright checks every locale, language selector, RTL/CJK layout, unique titles/descriptions and axe.
- **Scope limit:** tool workbenches and long-form guides remain English; this is documented in docs/I18N.md.
- **Verification:** 242 unit tests, 314 Chromium E2E, 22 cross-browser passed / 3 skipped, Lighthouse thresholds passed, 84 pages / 80 indexable URLs.



## Sprint 5 — niche privacy tools (2026-12-08)

- **Research:** live GSC 1 click / 110 impressions / 0.9% CTR / avg position 48.7; Reddit demand for PDF rotate/organize, EXIF removal, PDF-to-JPG; competitor review of PDF24, PDFTool, Barcode.new and iLovePDF. Plan: docs/growth-plan-2026-12-08.md.
- **New tools:** Organize PDF (rotate/reorder/delete), EXIF Metadata Viewer & Remover, Favicon Generator (ICO + PNG + manifest + ZIP). 36 tools total.
- **New guides:** rotate/reorder/delete PDF pages, remove EXIF/GPS metadata, favicon sizes and files. 20 guides total.
- **Why:** these are local-only jobs where upload-based competitors are weak; generic tools are too crowded for a new domain.
- **Verification:** unit, browser, accessibility, responsive and Lighthouse checks; 90 pages / 86 indexable URLs.



### Sprint 5 verification

| Check | Result |
| --- | --- |
| Build | 90 HTML pages, 86 indexable URLs |
| Unit | 250 passed / 33 files |
| Chromium E2E | 329 passed + 2 flaky retries |
| Cross-browser | 22 passed, 3 offline skips |
| Lighthouse | Passed: home 100, tools 93, JSON 100, image compressor 99, guide 99 |
| Static checks | SEO, links, sitemap, host, ads passed |
| Release gate | Only PUBLIC_CONTACT_EMAIL missing |



## Sprint 6 — PDF to JPG and PDF to text (2026-12-08)

- **Decision:** the next local-first gap after rotate/reorder was PDF rasterization and text extraction, where competitors usually upload the document or paywall the workflow.
- **New tools:** PDF to JPG (96/150/300 DPI, JPG/PNG, page range, ZIP) and PDF to Text (selectable text layer, page markers, TXT). 38 tools total.
- **New guides:** PDF to JPG without uploading; extracting PDF text and when OCR is needed. 22 guides total.
- **Engine:** PDF.js 4.10.38 (Apache-2.0), worker bundled, pages rendered sequentially; no upload.
- **Verification:** 253 unit tests, 342 Chromium E2E, 22 cross-browser passes / 3 skips, Lighthouse thresholds passed (99–100 performance), 95 pages / 91 indexable URLs.



## Sprint 7 — SERP gap audit (2026-12-08)

- Live Google SERP checks: not in the top 10 for pdf to jpg, organize pdf, 
emove exif metadata, pdf to text, compress image to 100kb, avicon generator, json formatter, merge pdf offline; GSC average position is 48.7.
- Top competitors win on exact-match domains/brands (exifremover.com, favicon.io, jsonformatter.org, image.pi7.org), page authority/backlinks, and an immediate tool above the fold; several top pages have only ~50–600 words.
- Improvements: exact-intent titles for seven tools, /pdf-tools topical hub with six tools/comparison/FAQ, internal footer/private-hub links, sitemap entry and tests.
- Final state: 95 pages / 91 indexable URLs. Full test and deploy verification recorded after the release.

## Sprint 8 - Search Console page-level diagnosis (2026-12-08)

- Live GSC (28 days): 1 click, 136 impressions, 0.7% CTR, average position 47.4. The index report (last updated 2026-12-04) shows 43 indexed and 3 not indexed; the sitemap reports 90 discovered pages.
- Almost every page with impressions is a guide, not a tool page:
  - `/guides/json-formatting-validation` - 1 click, 23 impressions, 4.3% CTR, position 48.0
  - `/guides/url-encoding-explained` - 19 impressions, position 69.4
  - `/guides/unix-timestamps-explained` - 16 impressions, position 45.8
  - `/guides/color-contrast-basics` - 14 impressions, position 58.3
  - `/guides/hash-functions-explained` - 11 impressions, position 22.7
  - `/guides/jwt-structure-common-mistakes` - 11 impressions, position 52.5
  - `/tools/sort-lines` - 9 impressions, position 7.6
- Interpretation: unique long-form guides are the only pages Google currently surfaces. Generic tool pages lose to exact-match brands and domains with far more authority, so page speed alone cannot win head terms at this stage.
- Actions: added an exact Unix timestamp examples table (targets `unix timestamp example`, position 17.0) and a worked SHA-256 example (targets the hash guide at position 22.7); clarified the sort-lines title; linked `/pdf-tools` from the home page and added PDF to JPG/text to the use-case list.
- Next: keep publishing intent-specific guides that link to tools, pursue real backlinks, and request indexing for the pages with the most impressions.

## Sprint 9 - Query-targeted guides, CTR and launch kit (2026-12-09)

- Added four guides aimed at queries the site already ranks for: `share percentage calculator` (position 6.3), `compress image to 100kb`, `remove exif iphone/android`, and `pdf to jpg 300 dpi`.
- Strengthened the Unix guide with a real examples table (`unix timestamp example`, position 17.0) and the hash guide with a worked SHA-256 example (position 22.7).
- Retitled four ranking guides for CTR and query match; linked the new guides from the percentage, image compressor, EXIF and PDF-to-JPG tools.
- Added `docs/launch-kit.md` with owner-only indexing and backlink actions. No automated posting, no purchased links and no invented claims.
- Build: 99 pages / 95 indexable URLs and 71 generated OG images.
- Verification: 253 unit tests, guides and SEO 12 passed, a11y on the four new guides passed, responsive 10 passed, Lighthouse thresholds passed, 0 production vulnerabilities.

## Batchlume privacy policy (2026-12-21)

- Added public `/privacy/batchlume` page with 13 policy sections, table of contents, effective date, application/publisher identification, responsive layout and JSON-LD.
- Verified against `F:\Application\pixora` source and docs: no backend/upload, local `package:image` isolates, WIC thumbnails/metadata, local SQLite (`pixora.db`) and bounded logs, Watch Folder/CLI local processing, Microsoft Store-only network bridge (`Batchlume.Pro.Lifetime`), 30-day local verified licence cache, no analytics/telemetry/crash SDK. Policy discloses that local logs can include file names/paths/error details and that logs do not auto-upload.
- Validation: typecheck pass (275 files, 0 errors/hints warnings 2 existing), lint pass, build 110 pages, `seo:lint` pass, links 110 HTML files, sitemap 107 URLs including `/privacy/batchlume`, host/ads pass; `batchlume-privacy.spec` 5/5 pass; targeted axe `/privacy` + `/privacy/batchlume` 2/2 pass; `seo.spec` pass. Privacy email (`PUBLIC_CONTACT_EMAIL`) remains unset and no address was invented. Canonical host remains `www.tinkerfern.work` because apex 308-redirects live; page route works at apex via redirect.

## Namerly product content cluster (2026-12-21)

- **Product page:** verified Namerly in `src/data/apps.ts`; rebuilt `/apps/namerly` with hero, four real Namerly screenshots (800w/1600w WebP), verified features, workflow, safety/privacy, exact Free vs Pro table, limitations, Store download CTA and 12 FAQs. `/apps` is now indexable; header/footer/homepage/search/privacy policy link to the product page.
- **Supporting content:** six new guides in `src/content/guides/` (category `software`, `relatedApps: ['namerly']`, reviewed 2026-12-21): getting started, rename multiple files in Windows, sequential numbering, photo bulk rename, avoiding conflicts, Free vs Pro. New `/compare/namerly-vs-other-batch-file-renamers` compares Namerly with Bulk Rename Utility, Advanced Renamer and PowerRename using official sources checked 2026-12-21.
- **Architecture:** reused Astro content collections/pages; no CMS, backend, database or auth added. Added `compare` content collection, `relatedApps` guide field, Namerly callout component, app/product/compare OG images, sitemap entries and updated `/apps` indexability check.
- **Validation:** typecheck 273 files/0 errors/0 warnings/2 existing hints; lint pass; `seo:lint` 109 pages; `check:links` 109 HTML files; `check:sitemap` 106 URLs; `check:host`/`check:ads` pass; build 109 pages/106 indexable. Playwright: `namerly.spec` 7 passed; `guides`+`namerly-privacy`+`namerly` 13 passed; `seo`+`guides`+`navigation`+`search`+`namerly-privacy` 25 passed; `runtime`+`responsive` 14 passed; targeted axe 11 passed. Unit: 37 files / 278 tests; full run had 277/278 passing with only the existing word-counter 300 ms wall-clock assertion failing under host CPU load, and isolated rerun of `word-counter` + `namerly` + `registry` passed 26/26.
- **Notes:** website uses owner-supplied US$4.99 one-time Pro price; older Namerly internal docs mention target US$14.99 and need owner reconciliation. The requested `tinkerfern.space` domain is NXDOMAIN and absent from the repo; work was deployed on existing canonical `www.tinkerfern.work`.

## Batch 10 — audit, shared engines and upgrades (2026-12-17)

- **Trust/SEO:** fixed stale 38-tool placeholders to 39 in JSON formatter/JSON↔YAML/localized homes; cleaned `/about`, `/contact`, `/privacy`, `/terms`, footer, `/private-tools` currency/operator/privacy/ads/analytics copy with dates updated to 2026-12-17; added `PUBLIC_LEGAL_ENTITY`/`PUBLIC_STUDIO_NAME` optional slots and validated conditional `PUBLIC_CONTACT_EMAIL` (no invented identity or email).
- **Monetization/analytics:** added `src/config/monetization.ts` and `AdSlot.astro`; ads off by default and allowlisted to guides plus 6 non-sensitive tools; sensitive/token/private-file tools never eligible. Analytics retains allowlisted event/property sanitisation, DNT/GPC, emits `tool_completed` on success, never transmits user input/files/filenames/output. Added unit tests `tests/unit/monetization.test.ts`.
- **Shared engines:** `text-engine.ts` deterministic multi-step text pipeline; `image.ts` `planPipelineCanvas` powering merged Resize→Format→Compress→Strip EXIF plus multi-file batch/ZIP; `data-converter.ts` bidirectional JSON↔CSV/JSON↔YAML; `pdf.ts` `assembleWorkspacePdf` for new `/tools/pdf-workspace` (39th tool) with merge/order/rotate/delete/selected-split, encrypted/corrupt rejection and large-workspace warnings.
- **Upgrades:** Password Generator passphrase mode; Text Diff granularity/ignore-whitespace/side-by-side/worker; JSON Formatter single-quote autofix, TypeScript generation, structural diff, worker >256 KiB; QR Generator vCard/mailto/SMS/WhatsApp modes, center logo with Q/H enforcement, local jsQR decode (file/paste), CSV batch ZIP. `jsqr` moved to runtime dependency and notices updated.
- **Decisions:** preserved all existing URLs and all 13 home locales during Core Update window; 2–3 language consolidation deferred; Phase 4 tools not implemented (spec/licence research in `docs/PHASE4-RESEARCH-2026-12-17.md`); batch compressor URL remains live pointing to merged Image Compressor; new PDF tool added instead of redirecting merge/split/organize.
- **Docs:** added `docs/MASTER-UPGRADE-REPORT-2026-12-17.md`, `docs/PHASE4-RESEARCH-2026-12-17.md`; updated `docs/SITE-MAP.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `docs/I18N.md`, `docs/OWNER-TODO.md`, `THIRD_PARTY_NOTICES.md`; fixed corrupted non-ASCII literals in JSON diff, QR, password, footer, private-tools, image compressor and registry title.
- **Verification:** `npm run typecheck` 268 files / 0 errors / 0 warnings (2 hints); `npm run lint` pass; unit 36 files / 273 passed; build 101 pages / 97 indexable URLs; seo-lint/links/sitemap/host/ads checks pass; changed-file Prettier check pass (full-repo format check limited by pre-existing untracked `QA_TEST_REPORT.md`); focused Chromium E2E 22 passed (text-toolkit, image-compressor, pdf-workspace, qr-generator) + 34 passed (json-formatter, json-to-csv, json-yaml, text-diff, password-generator, batch-image-compressor, navigation); targeted axe 18 passed (8 key routes + 10 changed/new tool pages); responsive 2 passed (mobile-320 + all 39 tool workbenches); privacy/network 3 passed; local final-build fetch check 11 routes HTTP 200 with no external scripts/ad/analytics markers and corrupted-literal scan clean; pushed commit `4fca893` to `main` and live-verified key routes 200, sitemap 97 URLs including `/tools/pdf-workspace`, and 0px overflow at 390px/1440px. Full Chromium suite not rerun in full during this batch due CPU contention (prior baseline passed). See `docs/MASTER-UPGRADE-REPORT-2026-12-17.md`.

## Batchlume launch article (2026-12-25)

- **Content:** added `/guides/introducing-batchlume-batch-image-studio` ("Introducing Batchlume: A Practical Batch Image Studio for Windows"), 1,617 words of body prose plus two responsive tables, seven genuine Batchlume 1.1.0 screenshots and official-source comparison section "How Does Batchlume Compare With Other Image Tools?". Used actual Astro guides collection (no Next.js/Sanity/CMS exists); added optional guide `keywords`/`subject` schema for JSON-LD/search.
- **Fact check:** verified against `F:\Application\pixora` source/docs and live Microsoft Store listing/add-on endpoints. The Store listing is live (free, release 2026-12-24) and the US add-on record is "Batchlume Pro Lifetime" at US$14.49 one-time/no subscription (not the older proposed US$14.99); article states US price, date and Store localization. Exact Store CTA is `https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&gl=VN` and opens in a new tab. Competitor facts for XnConvert, FastStone Photo Resizer, BatchPhoto and Caesium were checked on official sources 2026-12-25, using "Not verified" rather than "Not supported".
- **Assets/docs:** seven Store-ready PNGs preserved in the product repo; 28 AVIF/WebP derivatives (841,905 bytes) in `public/batchlume/`; deliverables `docs/marketing/BATCHLUME_LAUNCH_ARTICLE_REPORT.md`, `BATCHLUME_SCREENSHOT_MANIFEST.md`, `BATCHLUME_PRODUCT_FACT_CHECK.md`.
- **Validation:** typecheck 276 files / 0 errors / 0 warnings / 2 existing hints; lint and changed-file Prettier pass; unit 37 files / 278 tests pass; clean build 111 pages / 108 indexable URLs; seo-lint 111 pages, links 111 HTML files, sitemap 108 URLs, host/ads pass; Playwright launch+guides+SEO 17/17, responsive 6/6 (320/390/768/1366/1920 and guide tables), targeted axe article 1/1, runtime health 1/1; custom 1440/768/390 check showed 7/7 images, 0 console errors and 0 overflow.
- **Live:** commit `87805f6` pushed to `main`; `https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio` returns 200, apex returns 308 to www, OG image 200, sitemap 108 URLs includes the article, live CTA opens a new tab at the exact Store URL (`Batchlume - Tải xuống và Cài đặt miễn phí trên Windows | Microsoft Store`), all 7 images loaded, 0 console/page errors and 0 overflow at 1440/768/390 px. Article is live and publicly verified on 2026-12-25. No Store purchase transaction or editorial approval was claimed.
