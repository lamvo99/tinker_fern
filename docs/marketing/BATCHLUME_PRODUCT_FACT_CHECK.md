# Batchlume Product Fact Check

**Research and verification date:** 25 December 2026  
**Product:** Batchlume — Batch Image Studio (1.1.0 feature release; 1.1.1 Store packaging fix)  
**Publisher:** XingZhuang  
**Store app ID:** `9N7DW44S6H13` (URL slug `9n7dw44s6h13`)  
**Article:** `/guides/introducing-batchlume-batch-image-studio`  
**Fact-check status:** Complete for the published article; every product, pricing and competitor claim in the article maps to a source below.

## 1. Source hierarchy and method

Claims were checked in this order:

1. **Batchlume product source and release evidence** in `F:\Application\pixora` (actual folder name retained from the former Pixora codename).
2. **Live Microsoft Store listing and Storefront add-on response** for app `9N7DW44S6H13`, fetched on 25 December 2026.
3. **Official competitor sites and project documentation** fetched on 25 December 2026.
4. Existing TinkerFern repository conventions for article structure, schema and publishing.

Marketing copy was not treated as proof when source or official documentation disagreed. Where a detail could not be confirmed, the article says "Not verified" or omits the claim.

## 2. Primary Batchlume sources inspected

| Source | What it established |
| --- | --- |
| `F:\Application\pixora\README.md`, `pubspec.yaml`, `lib\core\app_info.dart` | Product name, version, Windows x64 target, package identity, publisher and Store IDs. |
| `lib\domain\services\feature_gate.dart` | Exact Free/Pro boundaries: 50-image Free batch cap, 3 Free custom presets, 20/500 history records, Pro features, 3 extra output profiles. |
| `docs\PRODUCTION_READINESS_REPORT.md`, `docs\RELEASE_NOTES.md`, `docs\RELEASE_NOTES_1.1.1.md` | 1.1.0 feature set (Watch Folder, CLI), 1.1.1 manifest fix, test summary (132 tests), Store identity, supported limits and local-first architecture. |
| `docs\PRODUCT_REQUIREMENTS.md`, `docs\ACCEPTANCE_CRITERIA.md` | Target users, jobs-to-be-done, excluded scope (no full editor, RAW, AI, cloud, accounts, mobile). |
| `docs\FREE_PRO_AND_ENTITLEMENTS.md`, `docs\FINAL_STORE_COMMERCE_AUDIT.md` | Free/Pro model, one-time Durable Add-on, proposed-versus-live pricing history, offline licence cache, Store bridge. |
| `docs\PRIVACY_SECURITY_AUDIT.md`, `docs\user\PRIVACY.md`, `docs\PRIVACY_SECURITY_AND_FILESYSTEM.md` | Local processing, no backend/upload/telemetry, local SQLite, safe export, Watch Folder/CLI behaviour, Store-only network path, 30-day offline Pro grace. |
| `docs\STORE_SCREENSHOT_MANIFEST.md`, `docs\evidence\README.md`, `docs\evidence\store-screenshots\raw\` | Genuine window captures, crop method, demo data and reviewed resolution (1584×900 Store-ready; raw 1600×900). |
| `dist\store-assets\screenshots\` | Store-ready PNG source files used to create the article's AVIF/WebP variants. |
| `dist\store-assets\listing-copy\*.md`, `docs\STORE_SUBMISSION_CHECKLIST.md`, `docs\STATUS.md` | Listing claims, current package status, 1.1.1 artifact hash and remaining historical caveats. |
| `docs\STORE_TESTING_GUIDE.md`, `docs\FINAL_STORE_COMMERCE_AUDIT.md` | Historical "not yet verified" purchase state in 1.1.0 engineering docs; not copied as current Store status without rechecking the live listing. |

## 3. Live Microsoft Store verification (25 December 2026)

### 3.1 Public listing

Fetched over HTTPS from the exact task URL and the US-localized equivalent:

- `https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&gl=VN` (task-specified CTA target) — HTTP 200.
- `https://apps.microsoft.com/detail/9n7dw44s6h13?hl=en-US&gl=US` — HTTP 200.

Observed facts in `window.pageMetadata` and page markup:

| Field | Verified value |
| --- | --- |
| Title | Batchlume |
| Publisher / developer | XingZhuang |
| Category | Photo & video |
| App price | Free (`displayPrice: "Free"`, price 0 in US market) |
| Release date | `2026-12-24T02:20:37.0458301Z` |
| Approximate package size | 21,948,070 bytes |
| Package family | `XingZhuang.Batchlume_eb8msssqqfr1g` |
| Has add-ons (US listing) | `true` |
| Third-party IAP | `false` |
| Website | `https://tinkerfern.work` |
| Rating count | 0 (no rating/review claim used) |
| Supported listed formats | JPEG, PNG, WebP, BMP, TIFF |
| Free-tier description | Up to 50 images per batch |
| Local-first listing copy | Local processing, no image upload for processing; Microsoft Store for Pro purchase and licence verification |
| Age/interactive label | Everyone / In-App Purchases (US listing) |

The Vietnam-localized HTML page returned `hasAddOns: false`, while the Microsoft Storefront add-on API for both US and VN markets returned the same add-on record. Because the market display was inconsistent, the article publishes only the **US** add-on price and states that Microsoft Store localizes the price by market. No claim is made about Vietnam purchase availability or localized price in the article.

### 3.2 Pro add-on and pricing

Official Microsoft Storefront add-on endpoint checked on 25 December 2026:

`https://storeedgefd.dsx.mp.microsoft.com/v9.0/products/9N7DW44S6H13/addons?market=US&locale=en-US`

Returned payload:

| Field | Verified value |
| --- | --- |
| Add-on Store product ID | `9N8BP7J4L884` |
| Title | Batchlume Pro Lifetime |
| Product type | Durable |
| US price on check date | **US$14.49** (`displayPrice: "$14.49"`) |
| Description wording | "Unlock unlimited batch processing, advanced resize and crop, logo watermarks, filename templates, custom presets, multi-output exports, and more. One-time purchase, no subscription." |
| SKU / availability | SKU `0010`, availability `9MZQFSR4FLFJ`, action `Purchase` |
| Localized VN API display (not used in article) | 319,900 VND (`319.900,00 ₫`) while VN listing HTML showed `hasAddOns: false` |

**Pricing decision:**

- Do **not** use the older proposed USD 14.99 figure from Batchlume docs; the live US Store add-on record on 25 December 2026 lists **US$14.49**.
- The article reports US$14.49 with the date and market, and explicitly says localized prices are shown by Microsoft Store.
- The one-time/no-subscription licence model is confirmed by both the Store add-on description and `docs/FINAL_STORE_COMMERCE_AUDIT.md`.
- A real end-user purchase/restore transaction was **not** executed in this verification. The article describes the Store add-on listing and pricing, not a tested purchase confirmation flow.

### 3.3 Version note and stale-document reconciliation

- The 1.1.0 docs say Store association, add-on publication and purchase validation were still external owner actions at the time those documents were written. The live public listing and add-on record checked on 25 December 2026 supersede that status for listing availability and price.
- The Store package size (21,948,070 bytes) is consistent with the documented 1.1.1 MSIX (21,933,908 bytes plus catalog overhead) released 24 December 2026. `docs/RELEASE_NOTES_1.1.1.md` states 1.1.1 only fixes the MSIX manifest headless-app classification and preserves all 1.1.0 features.
- All selected screenshots show **Batchlume 1.1.0**, the feature release. The article states this and says the current Store package is 1.1.1; it does not present the screenshots as 1.1.1 captures.
- Screenshot 08 (Pro upgrade screen showing "Store price unavailable" and add-on not found) was excluded because it no longer represents the live add-on listing.

## 4. Verified Batchlume capability matrix

| Capability | Free | Pro Lifetime | Evidence |
| --- | --- | --- | --- |
| Batch size | Up to 50 images; excess stays queued, can remove saved and continue | No artificial cap; practical limits from memory/disk/time | `feature_gate.dart`, `FREE_PRO_AND_ENTITLEMENTS.md`, `STORE_SCREENSHOT_MANIFEST.md` |
| Input formats | JPEG, PNG, WebP, BMP, TIFF, static GIF | Same | `listing-copy/full-description.md` |
| Output formats | JPEG, PNG, WebP, BMP, TIFF | Same | `listing-copy/full-description.md`; Store listing features |
| Resize | Basic fit, percentage, longest side; aspect ratio preserved | Adds fill/exact, upscale, stretch and padding/canvas | `feature_gate.dart`, `FREE_PRO_AND_ENTITLEMENTS.md` |
| Crop | Five centre ratios: 1:1, 4:5, 3:2, 16:9, 9:16 | Custom ratio and anchor | `feature_gate.dart`, `FREE_PRO_AND_ENTITLEMENTS.md` |
| Compression | Quality controls | Adds best-effort target file size for JPEG/WebP with met/not-met reporting | `listing-copy/full-description.md`, `PRODUCTION_READINESS_REPORT.md` |
| Watermark | Text watermark with position, size, colour, opacity and margin | Adds logo watermark, advanced anchors, rotation and tiling | `feature_gate.dart`, `FREE_PRO_AND_ENTITLEMENTS.md` |
| Rename | Prefix, suffix, sequence | Adds templates/tokens: `{name}`, `{ext}`, `{index}`, `{counter:000}`, `{width}`, `{height}`, `{date}` | `listing-copy/full-description.md` |
| Preview | Real preview of encoded output | Adds side-by-side source/result comparison | `PRODUCTION_READINESS_REPORT.md`; screenshot 03 |
| Presets | Built-in presets + 3 custom presets | Unlimited custom presets | `feature_gate.dart` |
| Multi-output | — | Up to 3 extra output profiles per run | `feature_gate.dart`, `PRODUCTION_READINESS_REPORT.md` |
| Folder structure | — | Preserve source subfolders under output folder | `listing-copy/full-description.md` |
| Workflow portability | — | Import/export workflow as local JSON (bounded to 1 MB) | `PRIVACY_SECURITY_AUDIT.md` |
| History | 20 records | 500 records | `feature_gate.dart` |
| Watch Folder | — | Local rules; stability/debounce, content-hash dedupe, retries, recovery rescan, output-subtree exclusion, optional Start on launch; runs only while app is open | `RELEASE_NOTES.md`, `PRIVACY_SECURITY_AUDIT.md` |
| CLI | — | `batchlume-cli.exe`; process/validate, dry-run, JSON, recursion, collision, continue-on-error, concurrency 1–4, exit codes 0–7 | `RELEASE_NOTES.md`, `PRODUCTION_READINESS_REPORT.md` |
| Safe export | Source files read-only; source path never used as output; verified temp file before final rename; skip/keep-both/overwrite/ask collisions | Same | `PRIVACY_SECURITY_AUDIT.md` |
| Local data | SQLite settings/presets/history/watch rules/licence cache; local bounded logs; no pixel data in DB | Same | `PRIVACY_SECURITY_AUDIT.md`, `user/PRIVACY.md` |

## 5. Privacy and local-first verification

| Claim in article | Verification |
| --- | --- |
| Images processed locally | Dart `package:image` isolates; WIC for thumbnails/metadata; Flutter text engine for text watermark rasterisation. |
| No Batchlume backend, cloud database or account | Source/dependency audit found none; product requirements and privacy audit confirm. |
| No analytics, telemetry or crash-reporting SDK | Confirmed in `PRIVACY_SECURITY_AUDIT.md`. |
| Only network path is Microsoft Store | Native `Windows.Services.Store` bridge for optional Pro query/purchase/recheck; no image upload. |
| Free processing independent of Store | Free features work without Store entitlement; tests document Store-unavailable Free operation. |
| 30-day offline Pro grace | `license_cache.dart` shared by GUI/CLI; expired/false/malformed/future caches do not unlock Pro. |
| Watch Folder/CLI local only | Read/write only chosen local paths; CLI reuses local engine, export pipeline and licence cache. |

## 6. Competitor research (official sources, checked 25 December 2026)

Research date is embedded in the article comparison section. The article uses "Not verified" when an official page did not establish a feature, rather than asserting the feature is unsupported.

### 6.1 Official sources

| Tool | Official sources fetched |
| --- | --- |
| XnConvert | https://www.xnview.com/en/xnconvert/ ; NConvert companion: https://www.xnview.com/en/nconvert/ ; format list: https://www.xnview.com/en/image-formats/ |
| FastStone Photo Resizer | https://www.faststone.org/FSResizerDetail.htm ; https://www.faststone.org/FSResizerDownload.htm ; licensing: https://www.faststone.org/order.htm |
| BatchPhoto | https://www.batchphoto.app/ (redirects/content at https://www.batchphoto.com/) ; https://www.batchphoto.com/features.html ; https://www.batchphoto.com/purchase.html ; https://www.batchphoto.com/comparison.html ; https://www.batchphoto.com/features-formats.html |
| Caesium | https://saerasoft.com/caesium ; https://www.caesium.app/ ; https://github.com/Lymphatus/caesium-image-compressor (README and GitHub API metadata) |

### 6.2 Verified comparison matrix

| Tool | Platforms | Batch workflow and automation | Free tier and licensing / price checked 25 Dec 2026 |
| --- | --- | --- | --- |
| **Batchlume** | Windows 10/11 x64 via Microsoft Store | Resize, crop, convert, compress, watermark and rename; real encoded preview; text watermark in Free, logo/advanced watermark and filename tokens in Pro. Watch Folder and CLI in Pro; Watch Folder runs only while app is open. | Free: 50 images/batch, 3 custom presets, 20 history records. Pro Lifetime: durable one-time add-on, US$14.49 in US Store; localized by market; no subscription. |
| **XnConvert** | Windows, macOS, Linux | 80+ actions including resize, crop, rotate, colour adjustments, filters and watermark; 500+ read and about 70 write formats; watch folders; command line via separate NConvert companion. Batch rename was not explicitly verified on the reviewed page. | Free for private, educational and non-profit use; commercial licence required for company use. Official table lists €15.00 for one licence, with volume tiers (€13.50 to €6.50); no subscription stated. |
| **FastStone Photo Resizer** | Windows downloads (installer or portable) | Convert, rename, resize, crop, rotate, colour depth/effects, text/watermark, border; sequential numbering and search-and-replace renaming; folder/non-folder structure; preview; multithreading. Folder watch and CLI were not verified on reviewed pages. | Free for personal and educational use; commercial licence US$19.95 one-time lifetime licence. Version listed as 4.5 (2025-12-29) on official pages. |
| **BatchPhoto** | Windows and macOS | 170+ formats including RAW; resize, crop, rotate, rename, date stamp, touch-up, effects/filters; purchase page presents text/logo watermarking with Pro; folder watch and scripts presented with Enterprise. | Free trial of fully featured app. Home US$29.95, Pro US$49.95, Enterprise US$129.95 listed sale prices (struck-through US$34.95/US$59.95/US$149.95); lifetime licence, no subscription; 12 months free updates, then paid update. |
| **Caesium** | Windows 10 (build 1809+) and macOS 12+ desktop downloads; separate CLI | Compression-focused JPG, PNG and WebP workflow with real-time preview, metadata options and folder-structure support; separate CaesiumCLT command-line tool. Folder watch, watermark and rename were not verified on official overview/README. | Free software with optional donations; source on GitHub under GPL-3.0. |

### 6.3 Pricing and licensing notes

- **Batchlume:** app is free; Pro Lifetime is a durable one-time add-on, not a subscription. US$14.49 is the US Store price on 25 December 2026. Regional prices are localized by Microsoft Store.
- **XnConvert:** free only for private/educational/non-profit use; companies must buy a licence. Official price table is per licence with volume tiers; no subscription statement appears on the reviewed page.
- **FastStone Photo Resizer:** free for personal and educational use; commercial licence is US$19.95 one-time lifetime. Free-for-commercial-use is not claimed.
- **BatchPhoto:** paid Home/Pro/Enterprise editions after a free trial; lifetime licence with no subscription, 12 months of free updates, then paid updates. Home is described for non-commercial use; Pro page mentions company use and watermarking/RAW; Enterprise page mentions automation, folder monitoring and scripts.
- **Caesium:** free/open-source, donation-supported; no paid tier stated on official pages.

### 6.4 Differentiators, strengths and honest boundaries

**Batchlume's verified differentiators**

- Focused Windows workflow for product/ecommerce batches, not a general photo editor.
- Real preview of the actual encoded output, including Pro side-by-side compare.
- Local-only image processing with no account, upload, analytics or telemetry; Store-only network bridge.
- Safe source handling and verified temp-file export.
- Multi-output profiles and source-subfolder preservation in Pro.
- Watch Folder and CLI automation reuse the same engine and export pipeline; one-time Pro licence.

**Competitor strengths where Batchlume is narrower**

- **XnConvert:** far broader format and action coverage (500+ read formats, 80+ actions), cross-platform, watch folders and NConvert CLI heritage.
- **FastStone Photo Resizer:** simple Windows batch conversion/renaming with a low-cost commercial lifetime licence and portable build.
- **BatchPhoto:** much broader photographic toolkit (RAW, date stamps, touch-up, effects, filters) on Windows and macOS, with a free trial.
- **Caesium:** compression-focused, free and open source, with a separate CLI; strong choice when compression alone is the job.

**Excluded or qualified claims**

- No claim that Batchlume supports HEIC/HEIF, AVIF or RAW input; those are explicitly unsupported. Animated GIF/WebP use the first frame.
- No claim of AI background removal, AI upscaling, full photo retouching or RAW development.
- No claim that Watch Folder runs as a background service or while Batchlume is closed; it runs only while the app is open.
- No claim of macOS, Linux, mobile or browser versions of Batchlume.
- No claim that Pro batch size is infinite; it has no artificial cap and remains bounded by disk, memory and time.
- No claim of Microsoft Store rating, review score, award, certification, editorial approval or performance ranking. Store rating count was 0.
- No claim that the older proposed USD 14.99 price is current; live US price on check date was US$14.49.
- No claim that a purchase/restore transaction was completed during this verification.
- No claim that competitors lack features just because their reviewed page did not document them; the matrix uses "Not verified".
- No claim that Batchlume processes metadata identically to desktop editors beyond what source/docs state; article stays with documented workflow capabilities.

## 7. Workspace and publishing discrepancies reported to the user

| Task assumption | Actual repository/deployment | Handling |
| --- | --- | --- |
| "Next.js + Sanity developer" / existing Sanity publishing workflow | TinkerFern is Astro 5.16.5 with `output: 'static'`; content is Markdown in `src/content/guides` and `src/content/compare`; there is no Sanity, CMS, auth or database. Publishing is commit/push to `main` + Vercel deploy. | Implemented using the actual Astro content collection and shared guide route; no duplicate blog/CMS system was added. Schema extended with optional `keywords` and `subject` fields for this article's structured data. |
| Domain `tinkerfern.work` | Live apex `tinkerfern.work` 308-redirects to canonical `https://www.tinkerfern.work`; site config and checks enforce `www`. | Article uses canonical `https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio`; apex resolves via redirect. The Store CTA uses the exact required `apps.microsoft.com` URL. |
| Suggested slug | No existing file/route named `introducing-batchlume-batch-image-studio`; no duplicate guide or compare entry. | Published as `/guides/introducing-batchlume-batch-image-studio`. |

## 8. Article claim-to-evidence summary

| Article claim / feature | Source / evidence |
| --- | --- |
| Published by XingZhuang; Store listing links to tinkerfern.work | Live Store `pageMetadata`, Store listing | 
| Free download; release date 24 Dec 2026 | Store `price: 0`, `displayPrice: Free`, `releaseDateUtc: 2026-12-24T02:20:37Z` |
| Pro Lifetime US$14.49 one-time/no subscription | Store add-on API, US market, 25 Dec 2026 |
| 1.1.1 is packaging fix preserving 1.1.0 features | `docs/RELEASE_NOTES_1.1.1.md` |
| Demo workflow details (8 images, 1080×1080, 1:1, Q82, text watermark, rename) | `docs/STORE_SCREENSHOT_MANIFEST.md`; selected genuine screenshots |
| Results 8 saved / 0 skipped / 0 failed / 400 KB saved | Screenshot 04 + manifest |
| Preview 1200×1500 PNG 125 KB → JPEG Q86 ~58.7 KB | Screenshot 03 + manifest |
| Multi-output profiles Web 1200 / Social 1080 / Thumbnail 400 | Screenshot 07 + manifest |
| Watch Folder status Monitoring, processed 1, open only | Screenshot 06 + manifest + source docs |
| CLI 6 WebP files processed, 0 failures | Screenshot 10 + manifest + evidence |
| Free/Pro limits and feature gates | `feature_gate.dart`, `FREE_PRO_AND_ENTITLEMENTS.md`, `PRODUCTION_READINESS_REPORT.md` |
| Supported formats and unsupported formats | `listing-copy/full-description.md`, Store listing features |
| Local-first, no account/upload/telemetry, 30-day offline grace | `PRIVACY_SECURITY_AUDIT.md`, `user/PRIVACY.md`, privacy policy page |
| Competitor facts and prices | Official sources section above, checked 25 Dec 2026 |
