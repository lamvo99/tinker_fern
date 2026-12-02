# Implementation progress

Last updated: 2026-12-03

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
- Audit Sprint 2: 12 new tools (URL encoder, Unix timestamp, hash, JWT, JSON↔CSV, case converter, dedupe, sort, whitespace, JPG→PDF, merge PDF), bringing the total to 28.
- JSON formatter: 10 MiB limit, sort keys, tree view with path copy, error jump and conservative fix suggestions.
- Image compressor: target-file-size mode for JPEG/WebP with explicit failure reporting.
- Content: 6 new original guides (12 total), previous/next guide navigation, same-topic recommendations and `/rss.xml`.
- Accessibility: high-contrast Shiki theme for code blocks; axe passes on every guide route.
- Tests: Playwright serves the built `dist/` through `scripts/serve-dist.mjs`; privacy/runtime/responsive loops have budgets sized for 28 tools.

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
| Unit | `npm run test:unit` | 215 passed / 26 files |
| Chromium E2E | `npx playwright test --project=chromium` | 242 passed |
| Cross-browser smoke | `npx playwright test tests/e2e/cross-browser.spec.ts` | 22 passed, 3 skipped (offline on non-Chromium) |
| Accessibility | `npx playwright test tests/e2e/a11y.spec.ts` | 52 passed (axe serious/critical = 0) |
| Lighthouse | `npm run lighthouse` | PASS: home 95/100/100/100, tools 100/100/100/100, JSON 100/100/100/100, image compressor 92/100/100/100, guide 100/100/100/100 |
| Static checks | `seo:lint`, `check:links`, `check:sitemap`, `check:host`, `check:ads` | PASS (58 pages, 54 indexable URLs) |
| Type check | `npm run typecheck` | 0 errors |
| Lint / format | `npm run lint`, `npm run format:check` | PASS |
| Build | `npm run build` | 58 static pages |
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
