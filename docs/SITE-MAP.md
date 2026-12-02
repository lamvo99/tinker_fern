# Site map — TinkerFern.work

Verified: 2026-12-02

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
| Sitemap/robots | `src/pages/sitemap.xml.ts` (registry-generated), `src/pages/robots.txt.ts` |
| Service worker | `public/sw.js` + `src/lib/sw-register.ts` |
| Manifest/icons | `public/manifest.webmanifest`, `public/icons/` |
| Security headers | `public/_headers` |

## Routes in the build (40 HTML files)

| Type | Routes |
| --- | --- |
| Home | `/` |
| Tools | `/tools` |
| Tools (16) | `/tools/json-formatter`, `/tools/text-toolkit`, `/tools/word-counter`, `/tools/text-diff`, `/tools/base64`, `/tools/qr-generator`, `/tools/password-generator`, `/tools/uuid-generator`, `/tools/color-palette`, `/tools/color-converter`, `/tools/percentage-calculator`, `/tools/date-calculator`, `/tools/unit-converter`, `/tools/image-compressor`, `/tools/image-resizer`, `/tools/image-converter` |
| Categories (7) | `/category/image`, `/category/text-data`, `/category/generators`, `/category/calculators`, `/category/design`, `/category/developer`, `/category/security` |
| Guides | `/guides` + 6 guide pages: `image-formats-explained`, `image-compression-basics`, `json-formatting-validation`, `qr-code-use-cases`, `naming-workflow`, `color-contrast-basics` |
| Apps | `/apps` (no published detail pages while unverified) |
| Site | `/about`, `/contact`, `/privacy`, `/terms` |
| Utility | `/search` (noindex), `/offline` (noindex), `/404.html` (noindex, real 404 status) |
| Machine | `/robots.txt`, `/sitemap.xml` (registry-generated), `/og/*.png` (build-generated) |
| Private | `/search`, `/offline`, `/apps` (while no verified app), `/404.html` |

`find dist -name '*.html' | wc -l` = 40, matching the table above. The sitemap contains 36 indexable URLs (40 minus 4 noindex pages).

## Live baseline observed 2026-12-02

- `https://tinkerfern.work/` → **308 to `https://www.tinkerfern.work/`**; www serves 200.
- Canonicals/OG URLs point to apex `https://tinkerfern.work`, while the serving host is www — **conflict (F-01)**.
- `/robots.txt` → 200, references `/sitemap.xml` after the sprint-1 change.
- `/sitemap-index.xml` → 200 before the change; the new build emits `/sitemap.xml` instead.
- `/search` has `noindex, follow`; unknown URLs return 404.
- All pages currently share one `og-default.png` in production; the new build emits unique tool/category/guide OG images under `/og/`.
