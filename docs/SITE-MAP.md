# Site map — TinkerFern.work

Verified: 2026-12-03

## Stack and commands

| Item | Value |
| --- | --- |
| Framework | Astro 5.16.5, `output: 'static'` |
| Language | TypeScript strict (Astro strict preset) |
| Package manager | npm 10.9.2 (pnpm unavailable in this environment) |
| Node | 22.17.0 |
| Dev | `npm run dev` → http://localhost:4321 |
| Build | `npm run build` → `dist/` |
| Preview | `npm run preview` → serves `dist/` |
| Tests | `npm run test:unit`, `npx playwright test`, axe spec |
| Hosting | Vercel (observed via response headers on 2026-12-02) |

## Source of truth

| Content | Location |
| --- | --- |
| Tools + SEO/FAQ/limits | `src/tools/registry.ts` |
| Tool UI + logic | `src/tools/<tool>/` |
| Categories | `src/data/categories.ts` |
| Guides (markdown) | `src/content/guides/` + `src/content.config.ts` |
| Apps | `src/data/apps.ts` |
| Site name/URL/storage keys | `src/config/site.ts` |
| Shared head/metadata | `src/layouts/BaseLayout.astro` |
| Tool page layout | `src/layouts/ToolLayout.astro` |
| Header/footer | `src/components/shell/` |
| Search index | `src/pages/search.astro` + `src/lib/search.ts` |
| Sitemap/robots | `src/pages/sitemap.xml.ts` (registry-generated), `src/pages/robots.txt.ts`, `src/pages/rss.xml.ts` (guide feed) |
| Service worker | `public/sw.js` + `src/lib/sw-register.ts` |
| Manifest/icons | `public/manifest.webmanifest`, `public/icons/` |
| Security headers | `public/_headers` |

## Routes in the build (99 HTML files)

| Type | Routes |
| --- | --- |
| Home | `/` |
| Tools | `/tools` |
| Tools (38) | `/tools/json-formatter`, `/tools/text-toolkit`, `/tools/word-counter`, `/tools/text-diff`, `/tools/base64`, `/tools/qr-generator`, `/tools/password-generator`, `/tools/uuid-generator`, `/tools/color-palette`, `/tools/color-converter`, `/tools/percentage-calculator`, `/tools/date-calculator`, `/tools/unit-converter`, `/tools/image-compressor`, `/tools/image-resizer`, `/tools/image-converter`, `/tools/url-encoder-decoder`, `/tools/unix-timestamp-converter`, `/tools/hash-generator`, `/tools/jwt-decoder`, `/tools/json-to-csv`, `/tools/csv-to-json`, `/tools/case-converter`, `/tools/remove-duplicate-lines`, `/tools/sort-lines`, `/tools/remove-extra-spaces`, `/tools/jpg-to-pdf`, `/tools/merge-pdf`, `/tools/split-pdf`, `/tools/color-contrast-checker`, `/tools/image-to-base64`, `/tools/batch-image-compressor`, `/tools/json-yaml`, `/tools/organize-pdf`, `/tools/exif-remover`, `/tools/favicon-generator`, `/tools/pdf-to-jpg`, `/tools/pdf-to-text` |
| Categories (7) | `/category/image`, `/category/text-data`, `/category/generators`, `/category/calculators`, `/category/design`, `/category/developer`, `/category/security` |
| Guides | `/guides` + 26 guide pages: `image-formats-explained`, `image-compression-basics`, `json-formatting-validation`, `qr-code-use-cases`, `naming-workflow`, `color-contrast-basics`, `unix-timestamps-explained`, `jwt-structure-common-mistakes`, `csv-vs-json`, `images-to-pdf-guide`, `url-encoding-explained`, `hash-functions-explained`, `base64-explained`, `uuid-v4-vs-v7`, `split-merge-pdf-guide`, `yaml-vs-json`, `password-length`, `organize-pdf-guide`, `remove-exif-metadata`, `favicon-guide`, `pdf-to-jpg-guide`, `pdf-to-text-guide`, `share-percentage-calculator`, `compress-image-to-100kb`, `remove-exif-iphone-android`, `pdf-to-jpg-300-dpi` |
| Private hub | `/private-tools` (local-processing explainer and tool directory) |
| PDF hub | `/pdf-tools` (six local PDF tools, comparison table and FAQ) |
| Localized homes | `/es`, `/pt`, `/fr`, `/de`, `/it`, `/ru`, `/id`, `/ja`, `/ko`, `/zh`, `/ar`, `/vi` |
| Target presets | `/tools/image-compressor/100kb`, `/200kb`, `/500kb` |
| Apps | `/apps` (no published detail pages while unverified) |
| Site | `/about`, `/contact`, `/privacy`, `/terms` |
| Utility | `/search` (noindex), `/offline` (noindex), `/404.html` (noindex, real 404 status) |
| Machine | `/robots.txt`, `/sitemap.xml` (registry-generated), `/rss.xml` (guide feed), `/og/*.png` (build-generated) |
| Private | `/search`, `/offline`, `/apps` (while no verified app), `/404.html` |

`find dist -name '*.html' | wc -l` = 99, matching the table above. The sitemap contains 95 indexable URLs (99 minus 4 noindex pages).

## Live baseline observed 2026-12-02

- `https://tinkerfern.work/` → **308 to `https://www.tinkerfern.work/`**; www serves 200.
- Canonicals/OG URLs now use `https://www.tinkerfern.work`, matching the serving host and the apex → www redirect.
- `/robots.txt` → 200, references `/sitemap.xml` after the sprint-1 change.
- `/sitemap-index.xml` → 200 before the change; the new build emits `/sitemap.xml` instead.
- `/search` has `noindex, follow`; unknown URLs return 404.
- All pages currently share one `og-default.png` in production; the new build emits unique tool/category/guide OG images under `/og/`.
