# Site map — TinkerFern.work

Verified: 2026-12-28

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
| Shared pure engines | `src/lib/text-engine.ts`, `src/lib/image.ts`, `src/lib/data-converter.ts`, `src/lib/pdf.ts` |
| Monetization policy | `src/config/monetization.ts`, `src/components/ads/AdSlot.astro` |
| Categories | `src/data/categories.ts` |
| Guides (markdown) | `src/content/guides/` + `src/content.config.ts` |
| Compare (markdown) | `src/content/compare/` + `src/pages/compare/[slug].astro` |
| Apps + product content | `src/data/apps.ts`, `src/data/namerly.ts`, `src/data/batchlume.ts`, `src/pages/apps/` |
| Namerly assets | `public/namerly/` (real screenshots + icon, WebP responsive sizes) |
| Batchlume assets | `public/batchlume/` (7 real screenshots in AVIF/WebP responsive sizes + 256px icon); originals stay in Batchlume source repo |
| Batchlume launch article | `src/content/guides/introducing-batchlume-batch-image-studio.md` |
| Site name/URL/storage keys | `src/config/site.ts` |
| Shared head/metadata | `src/layouts/BaseLayout.astro` |
| Tool page layout | `src/layouts/ToolLayout.astro` |
| Header/footer | `src/components/shell/` |
| Search index | `src/pages/search.astro` + `src/lib/search.ts` |
| Sitemap/robots | `src/pages/sitemap.xml.ts` (registry-generated), `src/pages/robots.txt.ts`, `src/pages/rss.xml.ts` (guide feed) |
| Service worker | `public/sw.js` + `src/lib/sw-register.ts` |
| Manifest/icons | `public/manifest.webmanifest`, `public/icons/` |
| Security headers | `public/_headers` |

## Routes in the build (115 HTML files including 3 legacy redirects)

| Type | Routes |
| --- | --- |
| Home | `/` |
| Tools | `/tools` |
| Tools (38) | `/tools/json-formatter`, `/tools/text-toolkit`, `/tools/word-counter`, `/tools/text-diff`, `/tools/base64`, `/tools/qr-generator`, `/tools/password-generator`, `/tools/uuid-generator`, `/tools/color-palette`, `/tools/color-converter`, `/tools/percentage-calculator`, `/tools/date-calculator`, `/tools/unit-converter`, `/tools/image-compressor`, `/tools/url-encoder-decoder`, `/tools/unix-timestamp-converter`, `/tools/hash-generator`, `/tools/jwt-decoder`, `/tools/json-to-csv`, `/tools/csv-to-json`, `/tools/case-converter`, `/tools/remove-duplicate-lines`, `/tools/sort-lines`, `/tools/remove-extra-spaces`, `/tools/jpg-to-pdf`, `/tools/merge-pdf`, `/tools/split-pdf`, `/tools/color-contrast-checker`, `/tools/image-to-base64`, `/tools/json-yaml`, `/tools/organize-pdf`, `/tools/exif-remover`, `/tools/favicon-generator`, `/tools/pdf-to-jpg`, `/tools/pdf-to-text`, `/tools/pdf-workspace`, `/tools/heic-to-jpg`, `/tools/csv-cleaner` |
| Categories (8) | `/category/image`, `/category/pdf`, `/category/text-data`, `/category/developer`, `/category/design`, `/category/generators`, `/category/calculators`, `/category/security` |
| Guides | `/guides` + 33 guide pages: `image-formats-explained`, `image-compression-basics`, `json-formatting-validation`, `qr-code-use-cases`, `naming-workflow`, `color-contrast-basics`, `unix-timestamps-explained`, `jwt-structure-common-mistakes`, `csv-vs-json`, `images-to-pdf-guide`, `url-encoding-explained`, `hash-functions-explained`, `base64-explained`, `uuid-v4-vs-v7`, `split-merge-pdf-guide`, `yaml-vs-json`, `password-length`, `organize-pdf-guide`, `remove-exif-metadata`, `favicon-guide`, `pdf-to-jpg-guide`, `pdf-to-text-guide`, `share-percentage-calculator`, `compress-image-to-100kb`, `remove-exif-iphone-android`, `pdf-to-jpg-300-dpi`, Namerly guides: `namerly-getting-started`, `how-to-rename-multiple-files-in-windows`, `how-to-rename-files-with-sequential-numbers`, `how-to-rename-photo-files-in-bulk`, `how-to-avoid-file-renaming-conflicts`, `namerly-free-vs-pro`, plus the Batchlume launch article: `introducing-batchlume-batch-image-studio` |
| Compare | `/compare/namerly-vs-other-batch-file-renamers` (Namerly vs Bulk Rename Utility, Advanced Renamer and PowerRename with official sources) |
| Private hub | `/private-tools` (local-processing explainer and tool directory) |
| PDF hub | `/pdf-tools` (seven local PDF tools, comparison table and FAQ) |
| Localized homes | `/es`, `/pt`, `/fr`, `/de`, `/it`, `/ru`, `/id`, `/ja`, `/ko`, `/zh`, `/ar`, `/vi` |
| Target presets | `/tools/image-compressor/100kb`, `/200kb`, `/500kb` |
| Apps | `/apps` (indexable directory, 2 verified) + `/apps/batchlume` (Batchlume batch image studio) + `/apps/namerly` (Namerly Windows batch file renamer product page) |
| Site | `/about`, `/contact`, `/privacy`, `/privacy/batchlume` (Batchlume Privacy Policy), `/namerly-privacy-policy`, `/terms` |
| Utility | `/search` (noindex), `/offline` (noindex), `/404.html` (noindex, real 404 status) |
| Machine | `/robots.txt`, `/sitemap.xml` (registry/content-generated), `/rss.xml` (guide feed), `/og/*.png` (build-generated) |
| Private | `/search`, `/offline`, `/404.html` |

`find dist -name '*.html' | wc -l` = 115, matching the table above. The sitemap contains 109 indexable URLs (115 HTML files minus `/search`, `/offline`, `/404.html` and the 3 noindex legacy redirect pages for Image Studio).

## Batch 2026-12-17 decisions

- **URL stability:** all existing tool URLs are preserved during the Core Update window; no redirects or mass deletions were made. `/tools/batch-image-compressor` remains live and points to the merged Image Compressor pipeline; `/tools/pdf-workspace` was added as a 39th tool instead of redirecting merge/split/organize URLs.
- **Localization:** the 13 home locales (English plus 12 localized homes) remain live. The requested 2–3 language consolidation is deferred until after the Core Update window because it would require mass removals/redirects; the existing hreflang cluster is reciprocal, self-referencing and includes `x-default`.
- **Phase 4 tools:** not implemented in this batch; spec and licence research is recorded in `docs/PHASE4-RESEARCH-2026-12-17.md`.

## File-tools growth and feedback batch – 2026-12-28

- **Batchlume product page:** `/apps/batchlume` added with 7 real screenshots, icon, Free/Pro comparison, FAQ and Microsoft Store CTA; `/apps` now lists two verified Windows apps; sitemap, OG image and SoftwareApplication/FAQ JSON-LD generated. Store links carry unique `utm_campaign` codes and click events.
- **Image Studio limit CTA:** reaching 20 files or 150 MiB shows the Batchlume message and Store/product links; HEIC/HEIF input is supported through the shared local decoder.
- **Measurement:** production-only cookieless Vercel Web Analytics loader (`/_vercel/insights/script.js`) plus allowlisted `window.va` event forwarding; optional Google Search Console meta tag via `PUBLIC_GSC_VERIFICATION`; `/privacy` and footer settings updated truthfully.
- **Publisher identity:** `/about`, `/contact`, `/privacy`, `/terms` and footer state that TinkerFern is a brand of XingZhuang and expose `qingxun5201314@gmail.com` (overridable with `PUBLIC_CONTACT_EMAIL`).
- **EXIF Remover upgrade:** multi-file batch + ZIP, lossless JPEG/PNG/WebP metadata stripping without recompression, minimal EXIF orientation preserved, HEIC/HEIF converted to clean JPG.
- **PDF category:** 7 PDF tools moved from Text & Data to `/category/pdf`; `/pdf-tools` and tool FAQs explain when to use PDF Workspace versus Merge, Split or Organize PDF.
- **New tools (final expansion for now):** `/tools/heic-to-jpg` and `/tools/csv-cleaner` (trim, dedupe, empty rows/columns, unambiguous date normalization, SheetNeat status callout).
- **Word segmentation:** shared `Intl.Segmenter` word/grapheme counting in Text Toolkit and Word Counter, including CJK/Thai text and large-input paths.
- **Homepage and categories:** homepage copy, popular ordering and category/card order now lead with images, PDFs and data files; calculators, QR and passwords are positioned lower. Text Toolkit and focused text tools explain when to use each; Namerly copy leads with local history, verified undo and interrupted-batch recovery.
- **Small fixes:** CSV to JSON now reports its 5 MiB limit; JSON formatter metadata states 10 MiB; category counts and search tests updated.

## Image Studio consolidation – 2026-12-28

- **Merged tools:** `/tools/image-resizer`, `/tools/image-converter` and `/tools/batch-image-compressor` are consolidated into **Image Studio** at `/tools/image-compressor` (compress, resize with presets, convert JPG/PNG/WebP and browser-supported AVIF, remove plain backgrounds, batch ZIP export). The public registry now has **36 tools**.
- **Legacy URLs:** the three old paths return 301/308 redirects to `/tools/image-compressor?mode=resize|convert|batch`; Astro emits noindex meta-refresh bridge pages for static hosts and `vercel.json` adds permanent redirects for Vercel.
- **Build footprint:** 108 generated pages plus 3 static redirect bridge pages = 111 HTML files; sitemap has 105 indexable URLs; old tool URLs are excluded from the sitemap and all old internal links were updated.
- **Kept separate:** EXIF Metadata Viewer & Remover (metadata inspection), Image to Base64 (embedding), JPG to PDF / PDF to JPG (PDF pipelines) and Favicon & App Icon Generator remain distinct tools.

## Batchlume privacy policy — 2026-12-21

- **New route:** `/privacy/batchlume` — public, indexable Batchlume Privacy Policy effective December 21, 2026 (110 HTML pages / 107 indexable URLs).
- **Policy scope:** Batchlume 1.1.0 Windows x64 app, `batchlume-cli.exe` and Watch Folder; local image processing, local SQLite/logs, no image uploads/backend, Microsoft Store licensing, dependencies, diagnostics, retention/deletion, children, security, changes and contact.
- **Privacy facts verified:** `F:\Application\pixora` source/docs; local Dart `package:image` isolates, WIC metadata/thumbnails, source read-only, atomic export temp files, local SQLite `%APPDATA%\Batchlume\Batchlume\pixora.db`, bounded local logs (can contain file names/paths/errors, no pixels), Store bridge only (`Batchlume.Pro.Lifetime`, `XingZhuang.Batchlume`), 30-day offline licence cache.
- **Integration:** linked from `/privacy` and footer; sitemap entry added; canonical remains site-wide `https://www.tinkerfern.work/privacy/batchlume` (apex 308 redirects to www).
- **Resolved contact (2026-12-29):** public support email now defaults to `qingxun5201314@gmail.com` (overridable via `PUBLIC_CONTACT_EMAIL`). Partner Center submission still needs owner Store association/add-on publication/trusted signing/WACK/listing support contact URL per Batchlume `docs/RELEASE_BLOCKERS.md`.

## Namerly content batch 2026-12-21

- **Namerly product page:** `/apps/namerly` replaced the pending-verification entry; `/apps` is now indexable (one verified app) and sitemap includes `/apps`, `/apps/namerly`, six new guides and the comparison page.
- **Content:** six Namerly guides (`/guides/namerly-getting-started`, `how-to-rename-multiple-files-in-windows`, `how-to-rename-files-with-sequential-numbers`, `how-to-rename-photo-files-in-bulk`, `how-to-avoid-file-renaming-conflicts`, `namerly-free-vs-pro`) and `/compare/namerly-vs-other-batch-file-renamers`.
- **Assets:** `public/namerly/` contains the app icon and four real Namerly release screenshots in responsive WebP sizes.
- **Domain note:** the task text referenced `https://tinkerfern.space`, but that host does not resolve (NXDOMAIN) and no such project/domain setting exists in this repository. The existing site is canonical `https://www.tinkerfern.work`; all new routes use that established host and deployment workflow.

## Batchlume launch article — 2026-12-25

- **New route:** `/guides/introducing-batchlume-batch-image-studio` — "Introducing Batchlume: A Practical Batch Image Studio for Windows" (111 HTML pages / 108 indexable URLs).
- **Content:** launch article with official-source competitor section "How Does Batchlume Compare With Other Image Tools?", verified Free/Pro matrix, local-first privacy summary, ecommerce demo workflow, seven genuine Batchlume 1.1.0 captures, exact Store CTA in a new tab and official sources checked 2026-12-25.
- **Architecture:** reused Astro guides collection (no Next.js/Sanity; no CMS); added optional guide `keywords`/`subject` schema fields for JSON-LD and search, article figure/CTA/responsive-table CSS, and inbound links from two image-compression guides.
- **Pricing/status:** live US Store add-on record on 2026-12-25 shows Batchlume Pro Lifetime at US$14.49 one-time (not the older proposed US$14.99); Store app listing is free with release date 2026-12-24. Originals preserved in `F:\Application\pixora`; web derivatives are in `public/batchlume/` (28 files, 841,905 bytes).
- **Deliverables:** `docs/marketing/BATCHLUME_LAUNCH_ARTICLE_REPORT.md`, `docs/marketing/BATCHLUME_SCREENSHOT_MANIFEST.md`, `docs/marketing/BATCHLUME_PRODUCT_FACT_CHECK.md`.
- **Live verification:** commit `87805f6`; `https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio` returns 200, apex returns 308 to www, OG image 200, sitemap 108 URLs includes the article, all 7 images load, 2 exact Store CTAs open a new tab and the live popup lands on the exact URL, 0 console errors and 0 overflow at 1440/768/390 px.

## Live baseline observed 2026-12-02

- `https://tinkerfern.work/` → **308 to `https://www.tinkerfern.work/`**; www serves 200.
- Canonicals/OG URLs now use `https://www.tinkerfern.work`, matching the serving host and the apex → www redirect.
- `/robots.txt` → 200, references `/sitemap.xml` after the sprint-1 change.
- `/sitemap-index.xml` → 200 before the change; the new build emits `/sitemap.xml` instead.
- `/search` has `noindex, follow`; unknown URLs return 404.
- All pages currently share one `og-default.png` in production; the new build emits unique tool/category/guide OG images under `/og/`.
