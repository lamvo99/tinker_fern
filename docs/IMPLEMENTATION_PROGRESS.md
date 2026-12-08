# Implementation progress

Last updated: 2026-12-07

## Current phase

Phase 9 complete; audit Sprint 1 and Sprint 2 implemented. Release candidate verified. Public launch is blocked only by owner-supplied values and legal/manual review recorded in `docs/RELEASE_REPORT.md`.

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
- App detail pages are not published because Pixora/Namerly metadata and download links are unverified.
- QR scanning is verified structurally and by automated jsQR decode, not by a physical phone scan.
- Manual screen-reader testing (NVDA/VoiceOver) is pending.
- Firefox/WebKit offline reload is skipped due to Playwright/browser limitations; Chromium offline is verified.
- No field Core Web Vitals or Search Console data until deployment.

## Next actions

1. Owner resolves the canonical host and supplies contact/legal values and verified app metadata.
2. Run `npm run release:check` with production values and deploy `dist/`.
3. Apply `vercel.json`/`_headers`, submit sitemap, monitor Search Console/Core Web Vitals.
