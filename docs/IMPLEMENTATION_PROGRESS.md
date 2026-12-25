# Implementation progress

Last updated: 2026-12-25

## Batchlume launch article — 2026-12-25

- **Public article:** `/guides/introducing-batchlume-batch-image-studio` ("Introducing Batchlume: A Practical Batch Image Studio for Windows") in `src/content/guides/introducing-batchlume-batch-image-studio.md`; 1,617 words of body prose, seven genuine Batchlume 1.1.0 screenshots, Free/Pro table and official-source comparison section "How Does Batchlume Compare With Other Image Tools?".
- **Architecture:** reused Astro guides collection and `/guides/[slug]` route. No Next.js/Sanity/CMS exists; no duplicate blog system was added. Optional guide `keywords`/`subject` fields added for Article JSON-LD and local search; responsive figure/CTA/table styles and static mobile TOC added; inbound links added from two image-compression guides.
- **Pricing/Store:** live Microsoft Store listing (US, 2026-12-25) is free with release date 2026-12-24; Storefront add-on record lists "Batchlume Pro Lifetime" (durable, one-time, no subscription) at US$14.49 in the US market. Article publishes US$14.49 with date/market and localization note (not the older proposed US$14.99). Exact required Store CTA appears twice with `target="_blank" rel="noopener noreferrer"`.
- **Assets/docs:** 28 AVIF/WebP derivatives in `public/batchlume/` (841,905 bytes) from preserved originals in `F:\Application\pixora`; marketing deliverables in `docs/marketing/BATCHLUME_LAUNCH_ARTICLE_REPORT.md`, `BATCHLUME_SCREENSHOT_MANIFEST.md`, `BATCHLUME_PRODUCT_FACT_CHECK.md`.
- **Local validation:** typecheck 276 files/0 errors/0 warnings/2 existing hints; lint pass; Prettier changed-file check pass; unit 37 files/278 tests; clean build 111 pages/108 indexable URLs; `seo:lint` 111 pages; `check:links` 111 HTML files; `check:sitemap` 108 URLs; host/ads pass; Playwright launch+guides+SEO 17/17; responsive 6/6 (320/390/768/1366/1920 + guide tables 320); targeted axe article 1/1; runtime health 1/1; custom 1440/768/390 visual/console check clean.
- **Live verification:** commit `87805f6` pushed to `main`; `https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio` verified HTTP 200, apex 308 to www, metadata/OG/JSON-LD/sitemap/7 images exact, CTA clicked in a real new tab at the exact Store URL, 0 console errors, 0 overflow at 1440/768/390 px. Article is live. Details in `docs/marketing/BATCHLUME_LAUNCH_ARTICLE_REPORT.md` section 10.2.

## Batchlume privacy policy — 2026-12-21

- **Public policy:** added `/privacy/batchlume` (`src/pages/privacy/batchlume.astro`) with 13 required sections, TOC, effective date December 21, 2026, app/publisher identification and WebPage + BreadcrumbList + SoftwareApplication JSON-LD.
- **Verified implementation findings:** Batchlume 1.1.0 local processing uses Dart `package:image` isolates, WIC thumbnails/basic metadata and Flutter text-engine watermark rasterization; source files are read-only, outputs are local temp-verified files; local SQLite at `%APPDATA%\Batchlume\Batchlume\pixora.db` stores settings/presets/history (Free 20 / Pro 500 records)/Watch Folder rules/cache, no image pixels; local 2 MiB-rotated logs may include file names/paths/errors but not pixels and are not auto-uploaded; Watch Folder/CLI reuse local pipeline; network is limited to `Windows.Services.Store` for optional `Batchlume.Pro.Lifetime` (30-day verified offline cache); no analytics/telemetry/ads/crash SDK or upload backend.
- **Integration:** linked from `/privacy` and footer; added to sitemap; `tests/e2e/batchlume-privacy.spec.ts` covers metadata, all 13 sections, TOC links, structured data, internal links and responsive 320–1920px.
- **Validation:** typecheck pass (275 files, 0 errors/0 warnings, 2 existing hints); lint pass; build 110 pages/107 indexable URLs; `seo:lint` 110 pages; `check:links` 110 files; `check:sitemap` 107 URLs; `check:host`/`check:ads` pass; `batchlume-privacy.spec` 5/5 passed; targeted axe `/privacy` and `/privacy/batchlume` 2/2 passed; `seo.spec` passed.
- **Unresolved:** no verified privacy contact email (`PUBLIC_CONTACT_EMAIL` unset; page links to `/contact`); canonical stays `https://www.tinkerfern.work/privacy/batchlume` because site-wide canonical/Vercel redirect is www; request specified apex `https://tinkerfern.work/privacy/batchlume` which returns 308 to www. Batchlume Store add-on publication/association, trusted signing/WACK and support/contact URL remain owner/Partner Center blockers.

## Namerly content cluster — 2026-12-21

- **Product page:** verified `Namerly` in `src/data/apps.ts` and rebuilt `/apps/namerly` with hero screenshots/CTAs, verified feature groups, workflow, real UI gallery, safety/privacy, exact Free vs Pro table, limitations, download and 12 FAQs. `/apps` is now indexable and linked from header/footer; homepage has a Namerly spotlight; search and `/namerly-privacy-policy` link to the product content.
- **Guides (6 new, category `software`, reviewed 2026-12-21):** `namerly-getting-started`, `how-to-rename-multiple-files-in-windows`, `how-to-rename-files-with-sequential-numbers`, `how-to-rename-photo-files-in-bulk`, `how-to-avoid-file-renaming-conflicts`, `namerly-free-vs-pro`.
- **Comparison:** new `/compare/namerly-vs-other-batch-file-renamers` article (Namerly vs Bulk Rename Utility, Advanced Renamer, PowerRename), based on official sites/docs checked 2026-12-21, with sources, pricing caveats, fair “best fit” notes and no fabricated ratings.
- **Assets:** `public/namerly/namerly-icon.png` and four real Namerly release screenshots in 800w/1600w WebP sizes with alt text and responsive `srcset`/dimensions.
- **SEO/structured data:** unique titles/descriptions/canonicals/OG; SoftwareApplication + FAQPage + BreadcrumbList on `/apps/namerly`; Article + BreadcrumbList on guides/compare; new OG images for app, six guides and compare; sitemap now includes `/apps`, `/apps/namerly`, six guides and compare.
- **Validation:** `typecheck` pass (273 files, 0 errors/0 warnings, 2 existing hints); `lint` pass; `seo:lint` pass (109 pages); `check:links` pass (109 HTML files, inbound minimum); `check:sitemap` pass (106 URLs); `check:host` pass; `check:ads` pass; build 109 pages/106 indexable; Chromium tests: `namerly.spec` 7 passed, `guides`/`namerly-privacy`/`namerly` 13 passed, `seo`/`guides`/`navigation`/`search`/`namerly-privacy` 25 passed, `runtime`+`responsive` 14 passed, targeted axe 11 passed; unit full run 277/278 with only the existing word-counter wall-clock timing assertion failing under host CPU load, and isolated `word-counter` + `namerly` + `registry` tests 26/26 passed.
- **Scope note:** no CMS/backend/database/auth; no invented ratings, reviews, testimonials, download stats or unsupported features. Owner input still needed to confirm the live Store price ($4.99 supplied for this build), version/package availability and Store association; source docs still mention an older target price of $14.99. The prompt’s `tinkerfern.space` domain is not configured in this repo/DNS; content is published on the existing canonical `www.tinkerfern.work` site.

## Audit/hardening and upgrade batch — 2026-12-17

- **Trust/SEO:** fixed stale 38-tool placeholders to 39; cleaned `/about`, `/contact`, `/privacy`, `/terms`, footer and `/private-tools` operator/privacy copy; added optional `PUBLIC_LEGAL_ENTITY`/`PUBLIC_STUDIO_NAME` and validated `PUBLIC_CONTACT_EMAIL`; no legal identity or contact email invented; privacy/terms dates updated to 2026-12-17.
- **Monetization policy:** added `src/config/monetization.ts` and `src/components/ads/AdSlot.astro`. Ads are off by default; when enabled they are limited to guides plus an explicit non-sensitive tool allowlist and never appear on Password Generator, JWT Decoder, Hash Generator, token/security tools or private-file inspectors. Analytics remains allowlisted/sanitised, respects DNT/GPC, emits `tool_completed`, and never sends inputs, files, filenames or outputs.
- **Shared engines/pipelines:** Text Toolkit deterministic multi-step pipeline (`src/lib/text-engine.ts`); Image Compressor merged Resize→Format→Compress→Strip EXIF pipeline plus multi-file batch/ZIP (`src/lib/image.ts`, `src/lib/dropzone.ts`); shared data converter core (`src/lib/data-converter.ts`) with bidirectional JSON↔CSV/JSON↔YAML; new 39th tool `/tools/pdf-workspace` built on `assembleWorkspacePdf` (`src/lib/pdf.ts`).
- **Selected upgrades:** Password Generator passphrase mode (138-word list, word count/separator/capitalize/digit options, entropy/strength validation); Text Diff lines/words/chars, ignore-whitespace, unified/side-by-side and worker options; JSON Formatter single-quote autofix, TypeScript type generation, structural diff and worker path >256 KiB; QR Generator vCard/mailto/SMS/WhatsApp payloads, optional center logo with Q/H enforcement, local jsQR image decode (file/paste), CSV batch→ZIP and runtime `jsqr` dependency notice.
- **Research only:** Phase 4 specs and licensing notes written in `docs/PHASE4-RESEARCH-2026-12-17.md` (Apple Icon Composer, Android adaptive/monochrome icons, Tesseract.js/PDF.js OCR, libheif LGPL-3.0 HEIC, pdf-lib redaction limits, qpdf). No Phase 4 tool pages or codecs were added.
- **URL/localization decisions:** no redirects or mass deletions during the Core Update window. `/tools/batch-image-compressor` remains live and points to the merged Image Compressor; all 13 home locales remain live with existing reciprocal hreflang cluster and `x-default`; 2–3 language consolidation and Phase 4 tools are deferred.
- **Docs:** updated `docs/SITE-MAP.md`, `THIRD_PARTY_NOTICES.md`, `docs/MASTER-UPGRADE-REPORT-2026-12-17.md`, `docs/PHASE4-RESEARCH-2026-12-17.md`, `docs/audit-log.md`, `docs/OWNER-TODO.md`, `docs/I18N.md`.

### Batch verification (2026-12-17)

| Check | Command | Result |
| --- | --- | --- |
| Type check | `npm run typecheck` | Pass — 268 files, 0 errors, 0 warnings, 2 existing hints (`scripts/lighthouse.mjs`, `src/lib/download.ts`) |
| Lint | `npm run lint` | Pass |
| Format (changed/new files) | `prettier --check` on changed/new files | Pass after formatting `THIRD_PARTY_NOTICES.md` and `package.json`; full-repo `format:check` remains subject to pre-existing untracked `QA_TEST_REPORT.md` |
| Unit | `npx vitest run tests/unit` | Pass — 36 files / 273 tests (transient word-counter timing failure under unrelated CPU load passed on rerun) |
| Build | `npm run build` | Pass — 101 pages (97 indexable URLs) |
| Static checks | `seo:lint`, `check:links`, `check:sitemap`, `check:host`, `check:ads` | Pass — 101 pages/HTML files; 97 indexable URLs; host `www.tinkerfern.work`; ads disabled |
| Chromium E2E (affected) | text-toolkit, image-compressor, pdf-workspace, qr-generator | Pass — 22 passed (2.0m) |
| Chromium E2E (remaining changes) | json-formatter, json-to-csv, json-yaml, text-diff, password-generator, batch-image-compressor, navigation | Pass — 34 passed (2.1m) |
| Accessibility (axe) | targeted key routes + upgraded/new tools | Pass — 8 routes + 10 tool pages, 0 serious/critical violations |
| Responsive | mobile-320 core routes + all 39 tool workbenches | Pass — 2/2 |
| Privacy/network isolation | `privacy.spec.ts` targeted (`pdf-workspace`, same-origin, storage) | Pass — 3/3 |
| Local route verification | fetch final `dist/` via `serve-dist.mjs` | Pass — 11 routes HTTP 200, no external scripts/ads/analytics by default, corrupted-literal scan clean |
| Live deployment | post-push check of `https://www.tinkerfern.work` | Pass — key routes 200 with updated content; sitemap 97 URLs; 390px/1440px key routes 0px overflow; default build loads no ad/analytics markers |
| Full Chromium suite | `npx playwright test --project=chromium` | Not run in full in this batch; targeted coverage above used because of environment CPU contention. Prior baseline full run passed before this batch. |

## Completed

- Phases 0–8 from the original plan: static Astro foundation, design system, 15 MVP tools, images/PWA/SEO/quality hardening.
- Audit Sprint 1: T0.1, T0.2, T0.3, T1.1 (code), T1.2, T1.3, T1.4, T1.5, T1.6, T1.7 (code), T1.8, T2.1, T3.3, T4.1 model, T5.0, T5.1, T5.2 (partial), T5.4, T5.5, N1, T9.1/T9.2.
- 16th tool: Word Counter & Character Counter (`/tools/word-counter`).
- Registry-generated `sitemap.xml` (36 indexable URLs, real lastmod), noindex pages excluded.
- Unique OG images for 16 tools, 7 categories and 6 guides via build-time sharp.
- Titles/descriptions normalized (title ≤ 60, description 110–160) and enforced by `seo-lint`.
- `/apps` noindex and hidden from navigation while no verified app exists.
- Guide cross-links, four related tools, footer guide links, inbound-link checker.
- Privacy analytics wrapper (disabled by default, allowlisted events only) and ads.txt gate.
- Cross-browser Playwright projects (Firefox, WebKit, Pixel 7, iPhone 14) and 240-screenshot baseline.
- Mobile 16px inputs, range `aria-valuetext`, privacy/cookie settings dialog, Ctrl/Cmd+Enter, remembered preferences.
- Audit Sprint 2: 16 new tools (URL encoder, Unix timestamp, hash, JWT, JSON↔CSV, case converter, dedupe, sort, whitespace, JPG→PDF, merge PDF, split PDF, contrast checker, image to Base64, batch image compressor), bringing the total to 38 with JSON ↔ YAML, Organize PDF, EXIF remover, Favicon generator, PDF to JPG and PDF to Text.
- JSON formatter: 10 MiB limit, sort keys, tree view with path copy, error jump and conservative fix suggestions.
- Image compressor: target-file-size mode for JPEG/WebP with explicit failure reporting.
- Content: 16 new original guides (22 total), previous/next guide navigation, same-topic recommendations and `/rss.xml`.
- Accessibility: high-contrast Shiki theme for code blocks; axe passes on every guide route.
- Tests: Playwright serves the built `dist/` through `scripts/serve-dist.mjs`; privacy/runtime/responsive loops have budgets sized for 38 tools.
- Growth audit (2026-12-07): live GSC showed 0 clicks / 88 impressions / position 56.2; desktop and mobile PageSpeed were 100 (mobile best-practices warning fixed).
- Added Split PDF, Color Contrast Checker, Image to Base64 and Batch Image Compressor; UUID v4/v7.
- Added `/private-tools`, three target-size image presets, three guides and query-matched metadata.
- Internationalization: fully localized home pages for 12 languages (es, pt, fr, de, it, ru, id, ja, ko, zh, ar, vi), translated chrome/footer, hreflang cluster, sitemap alternates and RTL/CJK checks.
- New JSON ↔ YAML converter, YAML vs JSON guide and password-length guide (38 tools, 26 guides).
- Niche privacy tools: Organize PDF (rotate/reorder/delete), EXIF metadata viewer/remover, Favicon generator (ICO/PNG/manifest ZIP).

## In progress

Nothing from the implemented scope. The remaining audit backlog is listed below.

## Remaining backlog

- F1 batch/ZIP and WASM worker pool; F2 HEIC/AVIF batch; F5 calculator extras; F6 IndexedDB handoff.
- N3 HEIC (license decision); C1 last three guides; C2 intent pages where presets genuinely differ; C3 localisation after Search Console data; C4 owner distribution.
- T3.1 CMP/consent and T3.2 AdSlot require an ad-network/publisher decision.
- T4.2 visible app CTA requires verified app data.
- T5.3 clipboard image paste; manual screen-reader and physical-device checks.
- Owner: canonical host DNS/Vercel primary domain, monitored contact email, legal identity/review, app metadata, analytics vendor, ad publisher ID, Search Console/Bing tokens, WASM codec licenses.

## Test results (final)

| Suite | Command | Result |
| --- | --- | --- |
| Unit | `npm run test:unit` | 253 passed / 34 files |
| Chromium E2E | `npx playwright test --project=chromium` | 342 passed (localized, tools, privacy, axe) |
| Cross-browser smoke | `npx playwright test tests/e2e/cross-browser.spec.ts` | 22 passed, 3 skipped (offline on non-Chromium) |
| Accessibility | axe in Chromium suite + Lighthouse | 0 serious/critical; Lighthouse accessibility 100 on all five URLs |
| Lighthouse | `npm run lighthouse` | PASS: home 99, tools 100, JSON 100, image compressor 100, guide 95; all thresholds met |
| Static checks | `seo:lint`, `check:links`, `check:sitemap`, `check:host`, `check:ads` | PASS (99 pages, 95 indexable URLs) |
| Type check | `npm run typecheck` | 0 errors |
| Lint / format | `npm run lint`, `npm run format:check` | PASS |
| Build | `npm run build` | 99 static pages (95 indexable) |
| Dependency audit | `npm audit --omit=dev` | 0 vulnerabilities |
| Release gate | `npm run release:check` | fails only on missing `PUBLIC_CONTACT_EMAIL` (owner) |

## Known issues

- Live host still redirects apex → www while canonical is apex; owner must flip Vercel primary domain or choose www and rebuild (`docs/HOSTING.md`).
- A monitored contact address and legal operator identity are still owner-supplied; release remains blocked until provided.
- Namerly is now published at `/apps/namerly` with six guides and a comparison article; Pixora still has no verified app metadata or download links.
- QR scanning is verified structurally and by automated jsQR decode, not by a physical phone scan.
- Manual screen-reader testing (NVDA/VoiceOver) is pending.
- Firefox/WebKit offline reload is skipped due to Playwright/browser limitations; Chromium offline is verified.
- No field Core Web Vitals or Search Console data until deployment.

## Next actions

1. Owner resolves the canonical host and supplies contact/legal values and verified app metadata.
2. Run `npm run release:check` with production values and deploy `dist/`.
3. Apply `vercel.json`/`_headers`, submit sitemap, monitor Search Console/Core Web Vitals.
