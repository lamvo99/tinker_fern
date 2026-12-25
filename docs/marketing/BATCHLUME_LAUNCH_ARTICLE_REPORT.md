# Batchlume Launch Article — Implementation and Verification Report

**Report date:** 25 December 2026  
**Article:** "Introducing Batchlume: A Practical Batch Image Studio for Windows"  
**Published route:** `/guides/introducing-batchlume-batch-image-studio`  
**Canonical URL:** `https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio`  
**Repository:** `F:\Application\utility_platform` (TinkerFern)  
**Product source:** `F:\Application\pixora` (Batchlume)

## 1. Executive summary

The launch article was written, fact-checked and implemented as a TinkerFern guide using the repository's real Astro content-collection workflow. It includes:

- 1,617 words of body prose excluding tables, figure captions, CTA boxes and source list (2,351 visible words inside `article.prose` including the two comparison tables, captions, CTAs and sources), within the requested ~1,200–1,800-word prose target;
- seven genuine Batchlume 1.1.0 window captures, each with alt text, caption, explicit dimensions and responsive AVIF/WebP variants;
- verified product facts from Batchlume source/docs and the live Microsoft Store listing/add-on record;
- two exact Store CTAs using `https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&gl=VN`, opening in a new tab;
- Free vs Pro table and a dated, official-source comparison section titled exactly **"How Does Batchlume Compare With Other Image Tools?"**;
- SEO metadata, unique build-time OG image, Article + BreadcrumbList JSON-LD and internal links;
- automated checks for metadata, images, CTA/new-tab behaviour, word count, responsive tables and no horizontal overflow.

**Important pricing finding:** the live US Microsoft Store add-on record on 25 December 2026 lists **Batchlume Pro Lifetime at US$14.49** as a durable one-time purchase with no subscription. The older proposed USD 14.99 figure in Batchlume docs is not published. Pricing is localized by Microsoft Store.

**Important status finding:** the Microsoft Store listing is live as a free download, with a Store release date of 24 December 2026. This supersedes older Batchlume engineering docs that recorded Store publication as pending. Screenshots remain from the 1.1.0 feature release; the current Store package is the 1.1.1 manifest fix.

## 2. Prompt-versus-repository discrepancies

| Prompt assumption | Actual repository / environment | Resolution |
| --- | --- | --- |
| "Next.js + Sanity developer" and "existing Sanity publishing workflow" | TinkerFern is **Astro 5.16.5**, `output: 'static'`, with Markdown content collections (`src/content/guides`, `src/content/compare`) and static pages. There is no Next.js, Sanity, CMS, auth or database. | Used the actual Astro guide collection and shared `/guides/[slug]` route. No duplicate CMS/blog system was introduced. Extended the guide schema with optional `keywords` and `subject` fields for SEO/search/structured data. |
| Domain `tinkerfern.work` | Apex `tinkerfern.work` returns 308 to `https://www.tinkerfern.work`; site config and all host/SEO checks enforce `www`. | Article canonical uses established `https://www.tinkerfern.work`. Apex works via redirect. All internal links use relative paths. |
| Suggested slug `introducing-batchlume-batch-image-studio` | No existing content entry, compare entry or route used that slug. | Published at `/guides/introducing-batchlume-batch-image-studio`. |
| Store listing/price must be verified, not assumed | Older Batchlume docs proposed USD 14.99 and recorded add-on publication as pending. Live Store listing and Storefront add-on endpoint on 25 Dec 2026 show a free app and US$14.49 US add-on. | Article uses US$14.49 with date/market and "localized by Microsoft Store"; no USD 14.99 claim. See `BATCHLUME_PRODUCT_FACT_CHECK.md`. |
| "Sanity" content workflow | No CMS or remote publishing API exists. | Publishing remains commit → push `main` → Vercel deploy, followed by live URL verification. |

## 3. Deliverables

| Deliverable | Path | Status |
| --- | --- | --- |
| Launch article | `src/content/guides/introducing-batchlume-batch-image-studio.md` | Complete |
| Implementation/verification report | `docs/marketing/BATCHLUME_LAUNCH_ARTICLE_REPORT.md` | This file |
| Screenshot manifest | `docs/marketing/BATCHLUME_SCREENSHOT_MANIFEST.md` | Complete |
| Product fact check + competitor matrix | `docs/marketing/BATCHLUME_PRODUCT_FACT_CHECK.md` | Complete |
| Optimised screenshot assets | `public/batchlume/` (28 AVIF/WebP files) | Complete |
| Launch E2E checks | `tests/e2e/batchlume-launch.spec.ts` | Complete |

## 4. Article structure and content coverage

| Requirement | Implementation |
| --- | --- |
| Title starts with required phrase | H1: "Introducing Batchlume: A Practical Batch Image Studio for Windows" |
| Intro | Opening explains product, publisher, Windows target, Free Store listing and 1.1.0/1.1.1 distinction; explicit launch-coverage disclosure. |
| Why built | "Why Batchlume exists" — workflow-first positioning for repeated batch jobs, not a full editor. |
| Real capabilities | "What Batchlume actually does" — queue, formats, workflow steps, presets, actual encoded preview, safe export, results/CSV/history. Includes unsupported-format boundary. |
| Realistic ecommerce workflow | "A realistic ecommerce workflow" — documented 8-image demo, 1080×1080 Fit + 1:1 crop + JPEG Q82 + text watermark + rename, preview, 8 saved / 400 KB saved, Pro multi-output, Watch Folder and CLI, with real screenshots. |
| Free vs Pro | "Free vs Pro" — prose plus responsive table and dated pricing/licensing subsection. |
| Privacy / local-first | "Local-first by design" — local processing, no backend/account/telemetry, Store-only network, local SQLite, 30-day offline Pro grace, links to Batchlume and TinkerFern privacy policies. |
| Competitor section | H2 exactly **"How Does Batchlume Compare With Other Image Tools?"** — dated official-source intro, responsive 5-tool matrix, who-should-choose-which bullets, official sources. |
| Audiences | "Who Batchlume is for, and when to choose something else" — target users and explicit non-goals. |
| Availability/download | "Availability and download" — live Store listing, Windows 10/11 x64, release date, current package note and exact Store CTA. |
| Closing | "Final thoughts" — concise conclusion and internal links. |
| Internal links | Links to `/privacy/batchlume`, `/privacy`, `/guides/image-formats-explained`, `/guides/image-compression-basics`, `/guides/compress-image-to-100kb`, `/guides/remove-exif-metadata`, `/tools/batch-image-compressor`, `/tools/image-compressor`, `/tools/image-resizer`. |
| External links | Exact Store CTA plus official XnConvert, NConvert, FastStone, BatchPhoto and Caesium sources. |
| Genuine visuals | 7 screenshots, 5–8 range. Originals preserved in product repo; only user-visible web copies added to `public/batchlume/`. |
| No invented claims | Unsupported formats, limited Watch Folder lifecycle, no AI/full-editor claims, no ratings/reviews, no competitor "Not supported" claims (uses "Not verified"). |

## 5. SEO metadata and structured data

| Field | Value |
| --- | --- |
| SEO title (`seoTitle`) | `Introducing Batchlume for Windows` |
| Rendered `<title>` | `Introducing Batchlume for Windows \| TinkerFern` (46 characters) |
| Meta description | "Introducing Batchlume, a local-first Windows batch image studio with real encoded previews, reusable workflows, Watch Folder and CLI automation." (144 characters) |
| Slug / route | `/guides/introducing-batchlume-batch-image-studio` |
| Canonical | `https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio` |
| Primary keyword | `Batchlume batch image studio` |
| Secondary keywords | `batch image editor Windows`, `batch resize convert compress`, `batch image watermark`, `Watch Folder image automation`, `local image processing` |
| OG type | `article` |
| OG image | `https://www.tinkerfern.work/og/guide-introducing-batchlume-batch-image-studio.png` (build-generated 1200×630 PNG) |
| OG image alt | `Introducing Batchlume: A Practical Batch Image Studio for Windows — TinkerFern guide` |
| Twitter card | `summary_large_image` |
| JSON-LD | `Article` (`headline`, `description`, `url`, `mainEntityOfPage`, `image`, `datePublished`/`dateModified` `2026-12-25T00:00:00Z`, author/publisher TinkerFern, `keywords` comma string, `about` SoftwareApplication Batchlume with Store URL, `inLanguage: en`) + `BreadcrumbList` (Home → Guides → title), matching existing guide pattern. |
| Indexability | Public, `index, follow, max-image-preview:large`; included in sitemap (108 indexable URLs) and RSS guide feed. |
| Search | Guide keywords added to the local site search index; article appears in guide footer/site navigation listings. |

## 6. Store CTA verification

**Exact required URL:** `https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&gl=VN`

- Rendered twice as primary buttons: opening CTA after intro and closing CTA in "Availability and download".
- Both have `target="_blank"` and `rel="noopener noreferrer"`.
- Hidden accessible text "(opens in a new tab)" included via `.visually-hidden`.
- Playwright test intercepts external Store navigation, clicks the CTA, asserts a popup opens at the exact URL, and closes it. 5/5 launch tests passed.
- Source list also links the US Store locale for pricing verification; this is not the primary CTA.
- Live CTA was verified after deployment (see section 10).

## 7. Screenshot assets and responsive behaviour

- 7 selected genuine captures: `01-dashboard`, `02-workflow`, `03-preview-before-after`, `04-results`, `07-multi-output-workflow`, `06-watch-folder-automation`, `10-cli`.
- 28 optimised files in `public/batchlume/` (AVIF + WebP at 1584×900 and 792×450), total 841,905 bytes.
- Originals remain untouched in `F:\Application\pixora\dist\store-assets\screenshots` and raw evidence in `F:\Application\pixora\docs\evidence\store-screenshots\raw`; details and SHA-256 hashes in `BATCHLUME_SCREENSHOT_MANIFEST.md`.
- All figures use `<picture>` with AVIF/WebP `srcset`; full frame maintained, no crop/stretch.
- 7 figures at 1440, 768 and 390 px loaded successfully with matching aspect ratios; article overflow 0 px.
- Sticky TOC was changed to static below 899 px so the mobile table of contents no longer covers article content while scrolling.

## 8. Comparison and pricing accuracy

- Competitor research date: **25 December 2026**.
- Competitors: XnConvert, FastStone Photo Resizer, BatchPhoto, Caesium; official sources listed in `BATCHLUME_PRODUCT_FACT_CHECK.md` and at the end of the article.
- Matrix uses "Not verified" rather than "Not supported" whenever an official page did not document a capability.
- The comparison matrix was changed from a 6-column feature table (which clipped in the narrow prose column) to a 4-column tool-row matrix with `table-layout: fixed`, and to stacked labelled cards below 640 px. Verified 0 px wrapper/page overflow at 320, 390, 768, 1366 and 1920 px.
- Pricing values are dated and explicit:
  - Batchlume Free; Pro Lifetime US$14.49 one-time in US Store (check date), localized by Store.
  - XnConvert free for private/educational/non-profit; commercial licence €15.00 for one licence with volume tiers.
  - FastStone Photo Resizer free for personal/educational use; commercial US$19.95 one-time lifetime.
  - BatchPhoto Home US$29.95 / Pro US$49.95 / Enterprise US$129.95 listed sale prices; lifetime, no subscription, 12 months free updates.
  - Caesium free/open source GPL-3.0, donation-supported.
- Excluded claims and strengths/weaknesses are recorded in `BATCHLUME_PRODUCT_FACT_CHECK.md` section 6.4.

## 9. Code and integration changes

| File | Change |
| --- | --- |
| `src/content/guides/introducing-batchlume-batch-image-studio.md` | New launch article, tables, figures, CTAs and source list. |
| `src/content/guides/compress-image-to-100kb.md`, `src/content/guides/image-compression-basics.md` | Added relevant internal links to the launch article. |
| `src/content.config.ts` | Optional guide `keywords` array (max 12) and `subject` object for structured data. |
| `src/pages/guides/[slug].astro` | Adds `keywords` and generic `subject` SoftwareApplication to Article JSON-LD while preserving Namerly `about` behaviour. |
| `src/pages/search.astro` | Indexes guide keywords in site search. |
| `src/styles/global.css` | Styles for article figures, CTA boxes, responsive table stacking, fixed-layout matrix table and static mobile TOC. |
| `public/batchlume/` | 28 optimised screenshot derivatives. |
| `tests/e2e/batchlume-launch.spec.ts` | New 5-test launch suite (metadata/JSON-LD/OG, images, responsive table, CTA new tab, length/internal links). |
| `tests/e2e/guides.spec.ts` | Guide count and RSS item count updated 32 → 33. |
| `tests/e2e/seo.spec.ts` | New route added to core canonical/OG checks, sitemap assertion and OG image existence check. |
| `tests/e2e/responsive.spec.ts` | New article added to overflow route set and guide table checks. |
| `tests/e2e/runtime.spec.ts` | New article added to runtime/no-console-error route set. |

No existing site URL, tool, privacy page, Namerly content or publishing architecture was regressed.

## 10. Validation and live verification

### 10.1 Local validation (completed 25 December 2026)

| Check | Command / scope | Result |
| --- | --- | --- |
| Type check | `npm run typecheck` | Pass — 276 files, 0 errors, 0 warnings, 2 pre-existing hints (`scripts/lighthouse.mjs`, `src/lib/download.ts`) |
| Lint | `npm run lint` | Pass |
| Format check (changed/new files) | `npx prettier --check ...` | Pass |
| Unit tests | `npm run test:unit` | Pass — 37 files / 278 tests |
| Production build | clean `.astro` cache + `npm run build` | Pass — 111 HTML pages, 108 indexable URLs; no duplicate content-id warning in clean build |
| SEO lint | `npm run seo:lint` | Pass — 111 pages, canonical host `www.tinkerfern.work` |
| Internal links | `npm run check:links` | Pass — 111 HTML files, no broken internal links, inbound minimum satisfied |
| Sitemap | `npm run check:sitemap` | Pass — 108 indexable URLs including new guide |
| Host / ads | `npm run check:host`, `npm run check:ads` | Pass |
| Launch E2E + guide/SEO regression | `npx playwright test tests/e2e/batchlume-launch.spec.ts tests/e2e/guides.spec.ts tests/e2e/seo.spec.ts --project=chromium` | Pass — 17/17 (launch 5/5, guides 3/3, SEO 9/9) |
| Responsive layout | Playwright responsive core routes + guide tables | Pass — 6/6: 320, 390, 768, 1366, 1920 px no overflow; guide tables at 320 px |
| Accessibility (targeted) | axe WCAG 2.2 AA tags on article | Pass — 1/1, 0 serious/critical violations |
| Runtime health | `runtime.spec.ts` no-console/page/request error route loop incl. article | Pass — 1/1 |
| Visual article QA | Scripted Playwright at 1440, 768, 390 px | Pass — 7/7 images loaded, 0 console errors, 0 overflow, matrix table 0 internal overflow, CTA href/target correct |
| Full Playwright suite | Not rerun in full for this batch | Targeted suites covering the change and related routes passed; prior baseline remains. |

### 10.2 Deployment and live verification (completed 25 December 2026)

- **Commit:** `87805f6` — `feat(content): publish Batchlume launch article`
- **Push:** `main` pushed to origin (`c90d6db..87805f6`); Vercel production deployment completed.
- **Live URL:** `https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio` — **HTTP 200**, content length 52,449 bytes, Vercel cache HIT.
- **Apex URL:** `https://tinkerfern.work/guides/introducing-batchlume-batch-image-studio` — **HTTP 308** redirect to the canonical `www` URL.
- **Live metadata:** `<title>Introducing Batchlume for Windows | TinkerFern</title>`; description 144 chars; canonical `https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio`; robots `index, follow, max-image-preview:large`; OG image `https://www.tinkerfern.work/og/guide-introducing-batchlume-batch-image-studio.png` (HTTP 200, `image/png`, 75,057 bytes).
- **Live JSON-LD:** Article present with headline "Introducing Batchlume: A Practical Batch Image Studio for Windows", all 7 keywords and `about.name: Batchlume`.
- **Live assets:** 7 article `<img>` tags with 7 non-empty alts and 7 `<figure class="article-figure">` blocks; 2 responsive tables. Sampled derivatives returned 200 with correct content types (`01-dashboard-1584.avif` 30,024 bytes `image/avif`; `01-dashboard-792.webp` 22,580 bytes `image/webp`; `10-cli-792.avif` 17,071 bytes `image/avif`). Live Playwright loaded all 7 AVIF `currentSrc` images at 1440, 768 and 390 px.
- **Live sitemap:** 108 URLs; new article present with `<lastmod>2026-12-25</lastmod>`.
- **Live CTA:** exactly 2 occurrences of exact href `https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&gl=VN`, both `target="_blank"` and `rel="noopener noreferrer"`. Real click opened a new tab at that exact URL; the live popup title was `Batchlume - Tải xuống và Cài đặt miễn phí trên Windows | Microsoft Store`.
- **Live layout/runtime:** Playwright against production at desktop 1440, tablet 768 and mobile 390 px returned 0 console errors, 0 page errors, 0 failed requests, 0 px page overflow, 0 px comparison-table overflow, 7/7 images loaded; TOC is static at 768/390 px (not sticky over content). `How Does Batchlume Compare With Other Image Tools?` heading present.
- **Publication status:** article is **live and publicly verified** as of 25 December 2026. No claim of Store purchase completion or Store editorial approval is made; only the live listing/add-on record and public page were verified.
