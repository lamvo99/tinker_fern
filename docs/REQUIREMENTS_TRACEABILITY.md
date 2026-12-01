# Requirements traceability

Each row maps a documented requirement area to implementation and verification. Status values: PASS (implemented and verified), PARTIAL (implemented, one verification mode unavailable), BLOCKED (owner input required).

## Product and architecture

| Requirement | Implementation | Verification | Status |
| --- | --- | --- | --- |
| Static Astro output, no backend | `astro.config.mjs`, no adapter | build output, route inspection, privacy tests | PASS |
| TypeScript strict | `tsconfig.json` (`astro/tsconfigs/strict`, noUncheckedIndexedAccess) | `astro check` | PASS |
| No database/auth/API/secrets | no server code; `release:check` scans build | network audit; source scan | PASS |
| Local-first processing | all `src/tools/*/logic.ts` / `main.ts` | privacy spec: no content requests | PASS |
| Dependency and license review | `qrcode` MIT, `diff` BSD-3-Clause; pinned versions | `npm audit`, package metadata | PASS |
| Brand/domain configured and testable | `src/config/site.ts`, `SITE_URL` env | brand SEO test; release check | PASS (TinkerFern / `https://tinkerfern.work`) |
| Contact and legal operator identity | `PUBLIC_CONTACT_EMAIL`, `PUBLIC_STUDIO_NAME` | release check | BLOCKED (owner values) |

## Design system and screens

| Requirement | Implementation | Verification | Status |
| --- | --- | --- | --- |
| Design tokens light/dark | `src/styles/tokens.css` | axe contrast, screenshots | PASS |
| Global styles, spacing, typography | `src/styles/global.css` | visual review | PASS |
| Header/nav/theme/search | `Header.astro`, `theme.ts` | navigation/runtime specs | PASS |
| Mobile drawer with focus return | `Header.astro` native dialog | navigation spec (Escape/focus) | PASS |
| Footer, category/tool/site links | `Footer.astro` | internal-link crawl | PASS |
| S01 Home | `src/pages/index.astro` | screenshots, responsive | PASS |
| S02 Tools index | `src/pages/tools/index.astro`, `ToolExplorer` | search spec | PASS |
| S03 Category detail | `src/pages/category/[slug].astro` | build + responsive | PASS |
| S04 Tool detail template | `src/pages/tools/[slug].astro`, `ToolLayout` | all 15 tool specs | PASS |
| S05/S06 Guides | `src/pages/guides/*`, content collection | build + axe | PASS |
| S07 Apps index | `src/pages/apps/index.astro` | build + axe | PASS |
| S08 App detail | `src/pages/apps/[slug].astro` | template; no entries | BLOCKED (unverified app data) |
| S09–S12 About/Privacy/Terms/Contact | pages with accurate implementation details | content review | PARTIAL (legal review pending) |
| S13 Search | `src/pages/search.astro` | search spec, XSS test | PASS |
| S14 Offline | `src/pages/offline.astro` + SW | PWA spec | PASS |
| S15 404 | `src/pages/404.astro` | navigation spec (status 404) | PASS |
| Responsive 320–1920 | CSS breakpoints | responsive spec, screenshots | PASS |
| States (empty/error/success/copied) | per-tool markup and `setStatus` | tool E2E specs | PASS |
| Keyboard/focus | native controls, dialog, visible focus | axe + keyboard tests | PASS |
| Reduced motion | global media query | CSS review | PASS |

## Tools (15)

| Tool | Logic | E2E | Privacy | Status |
| --- | --- | --- | --- | --- |
| JSON Formatter & Validator | `src/tools/json/logic.ts` | `json-formatter.spec.ts` | audit spec | PASS |
| Text Toolkit | `src/tools/text/logic.ts` | `text-toolkit.spec.ts` | audit spec | PASS |
| Text Diff Checker | `src/tools/diff/logic.ts` + worker | `text-diff.spec.ts` | audit spec | PASS |
| Base64 Encoder/Decoder | `src/tools/base64/logic.ts` | `base64.spec.ts` | audit spec | PASS |
| QR Code Generator | `src/tools/qr/logic.ts` | `qr-generator.spec.ts` | audit spec | PARTIAL (physical scan manual) |
| Password Generator | `src/tools/password/logic.ts` | `password-generator.spec.ts` | no storage/secret test | PASS |
| UUID Generator | `src/tools/uuid/logic.ts` | `uuid-generator.spec.ts` | no storage test | PASS |
| Color Palette Generator | `src/lib/color.ts` + palette main | `color-palette.spec.ts` | audit spec | PASS |
| Color Converter | `src/tools/color-converter/logic.ts` | `color-converter.spec.ts` | audit spec | PASS |
| Percentage Calculator | `src/tools/percentage/logic.ts` | `percentage-calculator.spec.ts` | audit spec | PASS |
| Date Calculator | `src/tools/date/logic.ts` | `date-calculator.spec.ts` | audit spec | PASS |
| Unit Converter | `src/tools/units/logic.ts` | `unit-converter.spec.ts` | audit spec | PASS |
| Image Compressor | `src/lib/image.ts` + compressor main | `image-compressor.spec.ts` | audit spec | PASS |
| Image Resizer | `src/lib/image.ts` + resizer main | `image-resizer.spec.ts` | audit spec | PASS |
| Image Format Converter | `src/lib/image.ts` + converter main | `image-converter.spec.ts` | audit spec | PASS |

## SEO, PWA, quality

| Requirement | Implementation | Verification | Status |
| --- | --- | --- | --- |
| Unique title/description/canonical/H1 | `BaseLayout.astro`, registry SEO | `seo.spec.ts` | PASS |
| Static crawlable content | Astro static output | dist HTML checks | PASS |
| OG/social metadata | `BaseLayout.astro` | `seo.spec.ts` | PASS |
| Sitemap/robots | `@astrojs/sitemap`, `robots.txt.ts` | `seo.spec.ts` | PASS |
| JSON-LD matches visible content | WebApplication, FAQPage, BreadcrumbList, Article | `seo.spec.ts` parse | PASS |
| No fake ratings/reviews/prices | no such schema | SEO review | PASS |
| Manifest/icons/maskable | `public/manifest.webmanifest`, generated PNGs | PWA spec | PASS |
| Service worker, cache versioning, cleanup | `public/sw.js` | PWA spec, cache inspection | PASS |
| Offline tool use after warm cache | SW navigation/asset caches | PWA spec | PASS |
| Update notification | `sw-register.ts`, banner | code review | PASS |
| Unit test coverage of pure logic | 16 test files | 138 assertions | PASS |
| E2E for every tool | 15 specs | Chromium | PASS |
| Accessibility axe | `a11y.spec.ts` | 28 scans, 0 serious/critical | PASS |
| GDPR/legal compliance | privacy/terms pages | owner legal review | PARTIAL |
| Performance budgets | measured with Chromium/gzip | performance spec and report | PASS (field data NOT VERIFIED) |
