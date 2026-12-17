# Audit, hardening and upgrade batch — 2026-12-17

This report covers the audit, trust/SEO cleanup, shared local-first engines, multi-step pipelines and selected tool upgrades completed on top of the deployed baseline (`a98bd7e`). All work remains static, local-first and URL-preserving.

## Constraints followed

- **No bulk redirects or deletions during the Core Update window:** all existing tool URLs remain live. `/tools/batch-image-compressor` still resolves and now points to the merged Image Compressor pipeline; `/tools/pdf-workspace` was added as a 39th tool rather than redirecting merge/split/organize URLs.
- **Local-first:** no accounts, uploads, server-side processing, backend or telemetry endpoint was added. Tools process files in the browser tab.
- **No invented facts:** no legal entity, postal address, support email, ratings, prices, publisher data, analytics volumes or backlinks were fabricated. Owner-supplied slots remain conditional/optional.
- **Ads and analytics are opt-in and off by default:** enablement requires explicit build flags; ads are restricted to guides and an allowlist of non-sensitive tools; sensitive token/security/private-file tools never receive ad slots or ad scripts.

## 1. Trust, SEO and indexing fixes

- Fixed stale tool-count placeholders (JSON formatter, JSON↔YAML, localized home copy) to **39 tools** and updated registry tests.
- Cleaned `/about`, `/contact`, `/privacy`, `/terms`, shared footer and `/private-tools` copy:
  - `/about` uses conditional operator/editorial slots (`PUBLIC_LEGAL_ENTITY`, `PUBLIC_STUDIO_NAME`); no entity is invented.
  - `/contact` only shows `PUBLIC_CONTACT_EMAIL` when a valid address is configured; otherwise it explains the honest no-channel state.
  - `/privacy` and footer copy accurately describe the default-off analytics/ads state and switch wording only when flags are enabled.
  - Dates updated to December 17, 2026.
- Added `src/config/monetization.ts` (`ADS_ENABLED`, `PUBLIC_ADS_CLIENT`, tool allowlist, blocked sensitive categories/tools) and `src/components/ads/AdSlot.astro`:
  - Default build renders no ad slots and loads no ad script.
  - Allowed slot surfaces: guides plus `percentage-calculator`, `date-calculator`, `unit-converter`, `color-palette`, `color-converter`, `color-contrast-checker`.
  - Password Generator, JWT Decoder, Hash Generator, token/security tools and private-file inspectors are never eligible.
- Analytics wrapper retains event/property allowlists and sanitisation; added `tool_completed` on successful completion (kept `tool_success` for compatibility). Only allowlisted event names and tool IDs are sent when explicitly enabled; user input, files, filenames, outputs and secrets are never transmitted; DNT/GPC remain respected.
- Added unit coverage in `tests/unit/monetization.test.ts` and kept privacy/network E2E coverage.

## 2. Shared engines and multi-step pipelines

- **Text Toolkit pipeline** — `src/lib/text-engine.ts` is the shared pure engine; `src/tools/text/logic.ts` re-exports it. Deterministic chain: Clean whitespace → Deduplicate lines → Sort → Transform case, with step toggles, preview, copy, download, status diagnostics and unit/E2E tests.
- **Image pipeline** — `planPipelineCanvas` in `src/lib/image.ts`; Image Compressor now runs Resize → Format convert → Compress → Strip EXIF/GPS in one session, with multi-file batch results, per-file save and ZIP download (`fflate`). Dropzone supports multiple files. `/tools/batch-image-compressor` remains live and points to this merged pipeline.
- **Data converters** — `src/lib/data-converter.ts` is the shared bidirectional core. JSON↔CSV has direction tabs, swap and both option panels; JSON↔YAML uses the shared core. Unit/E2E tests added.
- **PDF Workspace** — `assembleWorkspacePdf` in `src/lib/pdf.ts`; new `/tools/pdf-workspace` workbench supports up to 20 PDFs, merged page ordering, move up/down, rotate, delete, include/exclude checkboxes for selected-page export, build/download of merged and selected PDFs, encrypted/corrupt rejection, memory/size warnings and local-only processing. Linked from registry, tool routing, PDF hub and sitemap. Unit/E2E tests added.

## 3. Selected high-value tool upgrades

- **Password Generator:** added passphrase mode (138-word list), word count 4–20, separator validation, capitalize, add-number options, entropy/strength display and validation; existing password mode preserved. Unit/E2E coverage.
- **Text Diff:** added lines/words/characters granularity, ignore-whitespace option, unified and side-by-side views, worker updates and tests.
- **JSON Formatter:** single-quote auto-fix suggestion, TypeScript interface/type generator, structural JSON diff panel, Web Worker path for inputs over 256 KiB; existing tree/sort/format behavior preserved. Unit/E2E coverage.
- **QR Generator:** added vCard, mailto, SMS and WhatsApp payload modes; optional center logo with Q/H error-correction enforcement and SVG disabled while a logo is used; local jsQR image decoding (file picker + paste) with no upload; CSV batch generation to ZIP (up to 100 rows, `fflate`). `jsqr` moved from devDependencies to runtime dependencies and documented in `THIRD_PARTY_NOTICES.md`. Unit/E2E tests added.

## 4. Phase 4 research (no new Phase 4 pages shipped this cycle)

Spec and licence research is recorded in `docs/PHASE4-RESEARCH-2026-12-17.md`, including:

- Apple Icon Composer / App Store icon sizing, opaque no-alpha requirement and appearance variants, with official Apple references.
- Android adaptive icon 108×108 dp layers, 66×66 dp safe zone, `<monochrome>` layer and mask previews.
- Tesseract.js/Tesseract data (Apache-2.0) and PDF.js rendering approach for future local OCR.
- libheif/libde265 (LGPL-3.0) constraints for HEIC: separate unmodified WASM assets, licence/source notices, worker lifecycle, EXIF stripping via canvas re-encode.
- pdf-lib limitations on text extraction/redaction and qpdf compression caveats; no false “redaction” claims.
- Recommended staggered order for future cycles max 1–2 new high-demand tools per cycle.

## 5. Deferred / blocked items

- **Localization consolidation to 2–3 languages:** deferred. The request conflicts with the no-mass-deletion/redirect constraint during the Core Update window. All 13 home locales (English + 12 translated homes) remain live with the existing reciprocal/self-referencing hreflang cluster and `x-default`. No non-home hreflang alternates were added because tools and guides remain English-only.
- **Phase 4 tools** (HEIC conversion, OCR, PDF compressor, share-safe metadata/redaction, app icon preflight, regex/cron, large CSV viewer): research only; not implemented this cycle.
- **Language/topical scope:** no new languages were added; tool/guide pages remain English to avoid thin translations and dilution.
- **Owner inputs still required:** legal entity/operator name/address/jurisdiction, monitored `PUBLIC_CONTACT_EMAIL`/support URL, `PUBLIC_LEGAL_ENTITY`/`PUBLIC_STUDIO_NAME`, GSC/Bing verification, analytics vendor/endpoint + `PUBLIC_ANALYTICS_ENABLED`, `ADS_ENABLED` + `PUBLIC_ADS_CLIENT` + publisher ID/CMP/consent review, native-speaker review of localized homes, verified app metadata/Store package validation, and any future WASM codec licence approval.

## 6. Validation results

_Filled from the final builds/runs below; see `docs/audit-log.md` and `docs/IMPLEMENTATION_PROGRESS.md` for the same batch records._

| Check | Command | Result |
| --- | --- | --- |
| Type check | `npm run typecheck` | Pass — 268 files, 0 errors, 0 warnings (2 existing hints: `scripts/lighthouse.mjs` already-awaited promise and `src/lib/download.ts` deprecated `execCommand`) |
| Lint | `npm run lint` | Pass — no errors/output |
| Unit | `npx vitest run tests/unit` | Pass — 36 files / 273 tests passed (first parallel run under unrelated CPU load had a transient word-counter timing failure at 443 ms vs 300 ms; rerun passed) |
| Build | `npm run build` | Pass — 101 pages built |
| Static checks | `seo:lint`, `check:links`, `check:sitemap`, `check:host`, `check:ads` | Pass — seo-lint 101 pages; links 101 HTML files; sitemap 97 indexable URLs; host `www.tinkerfern.work`; ads disabled |
| Focused Chromium E2E | text-toolkit, image-compressor, pdf-workspace, qr-generator | Pass — 22 passed (2.0m) |
| Remaining upgraded-tool Chromium E2E | json-formatter, json-to-csv, json-yaml, text-diff, password-generator, batch-image-compressor, navigation | Pass — 34 passed (2.1m) |
| Accessibility | axe specs (targeted changed routes/tools) | Pass — 8 key routes + 10 tool workbenches, 18/18 no serious/critical violations (8 routes 59.2s; 10 tools 1.5m) |
| Responsive | 320px overflow / tool workbenches | Pass — 2/2 (32.2s); core routes + all 39 tool workbenches at 320px |
| Privacy/network isolation | targeted `privacy.spec.ts` | Pass — 3/3 (22.4s): `pdf-workspace` transmission check, same-origin requests, no secrets in storage |
| Local route/build verification | `serve-dist.mjs` fetch check against final `dist/` | Pass — 11 key routes HTTP 200, 0 external scripts, no ad/analytics markers by default, corrupted-literal scan clean |
| Live deployment verification | `https://www.tinkerfern.work` after push `4fca893` | Pass — `/tools/pdf-workspace`, `/about`, `/contact`, `/privacy`, `/terms`, `/tools`, `/tools/qr-generator` return 200 with updated titles/content; sitemap 97 URLs includes `/tools/pdf-workspace`; 390px and 1440px checks on 11 key routes show 0px horizontal overflow; no ad/analytics markers by default |
| Full Chromium suite | `npx playwright test --project=chromium` | Not run in full in this batch; targeted affected specs + axe/responsive/privacy suites were run instead due environment CPU contention. Prior full Chromium baseline passed before this batch. |

### Notes on test failures resolved during this batch

- Fixed stale non-ASCII placeholders/separators in JSON diff output, QR batch hint, Password Generator hint, footer privacy copy, private-tools FAQ, Image Compressor pipeline hint and PDF Workspace title.
- Fixed PDF Workspace “move page up” swap logic (the previous result left order unchanged).
- Added an upload-format race guard in Image Compressor so a user format choice made while an image is decoding is preserved.
- Corrected E2E expectations/order for Text Toolkit pipeline toggles, Image Compressor target-size mode, QR decode upload (MIME/name supplied to input) and PDF Workspace merged order.
