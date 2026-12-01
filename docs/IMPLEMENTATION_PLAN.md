# Implementation plan - TinkerFern

Status: implemented, in final verification
Last updated: 2026-12-01

## Baseline

- Repository contained only `docs/` (no application code, no git repository).
- Node.js v22.17.0 and npm 10.9.2 available; pnpm was not installed.
- Documentation package read in full, including all 15 tool specs, design system, QA, SEO, PWA and release docs.
- Architecture kept static-only: Astro `output: 'static'`, no adapter, no API routes, no database.

## Stack

| Area | Choice |
| --- | --- |
| Site framework | Astro 5 (static output) |
| Language | TypeScript strict, `noUncheckedIndexedAccess` |
| UI | Astro components + scoped/global CSS tokens, vanilla TS client modules |
| QR | `qrcode` (MIT) matrix generation, custom safe SVG + PNG renderer |
| Diff | `diff` (jsdiff, BSD-3-Clause) line-array diff in a Web Worker |
| Unit tests | Vitest + happy-dom for storage tests |
| E2E | Playwright (Chromium) + axe-core |
| Package manager | npm (pnpm absent; documented decision) |

## Phases and gates

| Phase | Scope | Gate | Status |
| --- | --- | --- | --- |
| 0 | Repo/docs audit, baseline | static-only confirmed | PASS |
| 1 | Astro foundation, tokens, layouts, header/footer, 404, legal pages | build renders base routes | PASS |
| 2 | Registry, categories, guides, SEO metadata, sitemap, robots, search index | registry validation + static HTML | PASS |
| 3 | Shared tool framework, status, copy/download, dropzone, object URL lifecycle, workers | shared patterns apply to all tools | PASS |
| 4 | Text/developer tools: JSON, Text Toolkit, Diff, Base64, Password, UUID | unit + E2E + privacy | PASS |
| 5 | QR, palette, color converter, percentage, date, units | unit + E2E | PASS |
| 6 | Image compressor, resizer, converter | file limits, MIME, E2E, cleanup | PASS |
| 7 | Growth pages, guides, app directory handling | unique content, no unverified claims | PASS (app listings BLOCKED by missing owner data) |
| 8 | PWA, SEO, accessibility, performance hardening | axe, offline, sitemap, budgets | PASS |
| 9 | Release preparation | release checklist | PARTIAL — owner values and legal review are external blockers |

## Work breakdown (implemented)

1. Design tokens (light/dark), global styles, responsive shell, accessible mobile drawer.
2. 15 tool pages, each with its own Astro workbench, pure logic module, DOM module and tests.
3. Typed tool registry with build-time validation (duplicate IDs/slugs, missing metadata, invalid related tools, duplicate SEO titles/descriptions).
4. Category pages (7), guides index + 6 original guides, tools index with client filtering, search page with deterministic local index.
5. SEO: unique title/description/canonical/OG, breadcrumbs, JSON-LD, sitemap (trailing-slash normalized), robots.txt, static HTML content.
6. PWA: manifest, generated PNG icons, maskable icon, versioned service worker, offline fallback, update banner.
7. Privacy: local-only processing, no network in tools, no content in localStorage, object URL revocation, crypto password/UUID generation.
8. QA: 138 unit assertions across 16 files, 16 tool/global E2E specs, axe scans on 27 routes, responsive checks at 320–1920px, network isolation audit, offline tests, screenshots.

## Remaining before public launch (owner-owned)

1. Real brand, domain (`SITE_URL`), studio/legal identity, contact address, governing law.
2. Legal review of privacy policy and terms.
3. Pixora/Namerly verified metadata and official download URLs before `/apps/:slug` pages publish.
4. Host deployment, HTTPS, header configuration (template in `public/_headers`), Search Console verification and sitemap submission.
5. Manual screen-reader and physical QR scan spot checks (environment limitation recorded).
