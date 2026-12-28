---
title: 'Introducing Batchlume: A Practical Batch Image Studio for Windows'
seoTitle: 'Introducing Batchlume for Windows'
description: 'Introducing Batchlume, a local-first Windows batch image studio with real encoded previews, reusable workflows, Watch Folder and CLI automation.'
category: software
relatedTools: ['image-compressor']
relatedApps: []
keywords:
  [
    'Batchlume',
    'batch image studio',
    'batch image editor Windows',
    'batch resize convert compress',
    'batch image watermark',
    'Watch Folder image automation',
    'local image processing',
  ]
subject:
  name: 'Batchlume'
  url: 'https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&gl=VN'
reviewed: '2026-12-25'
order: 33
---

Batchlume is a Windows desktop application for repeatable batch image work: resize, crop, convert, compress, watermark and rename images through one saved workflow, without uploading them. It is published by XingZhuang and listed on Microsoft Store as a free download for Windows 10 and Windows 11 x64. The 1.1.0 release added Watch Folder and command-line automation; 1.1.1 is a packaging fix that keeps the same features.

This is launch coverage based on the application source, release evidence, genuine window captures and the live Store listing, not an independent benchmark. Every screenshot below is a real Batchlume 1.1.0 window capture on Windows 11 using generated demo images. Where a capability has a practical limit, this article says so.

<div class="batchlume-cta">
  <p class="batchlume-cta__eyebrow">Batchlume for Windows</p>
  <p class="batchlume-cta__title">Try the free edition from Microsoft Store</p>
  <p class="batchlume-cta__copy">Free covers everyday batches up to 50 images. Pro Lifetime is an optional one-time upgrade.</p>
  <a class="btn btn-primary" href="https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&amp;gl=VN&amp;utm_source=tinkerfern&amp;utm_medium=website&amp;utm_campaign=batchlume_article_top" target="_blank" rel="noopener noreferrer">Get Batchlume on Microsoft Store <span class="visually-hidden">(opens in a new tab)</span></a>
</div>

## Why Batchlume exists

Most small image jobs start the same way: a folder of mixed photos and product shots needs one consistent shape, format and size. Doing that by hand is slow and easy to get wrong, while a full photo editor is overkill for applying five decisions to forty files. Batchlume is deliberately narrower than an image editor. It is a workflow-first desktop utility for online sellers, bloggers, content creators, photographers and small businesses that repeatedly prepare image collections. Define a workflow once, save it and reuse it; the app handles the queue, preview, collision checks and export.

## What Batchlume actually does

You add files or folders through the Queue, including drag and drop, and Batchlume reads dimensions, format and file size and shows thumbnails. Supported inputs are JPEG, PNG, WebP, BMP, TIFF and static GIF; outputs are JPEG, PNG, WebP, BMP or TIFF. HEIC/HEIF, AVIF and camera RAW are not supported, and animated GIF or WebP files use their first frame.

The Workflow screen combines resize, crop, padding, format and quality, optional target file size, watermark, filename rules, output profiles and folder preservation. Built-in presets cover common jobs such as web-ready resizing, marketplace listings, square product shots and social crops, and you can save your own. Preview renders the actual encoded result before the batch runs.

Export protects source images. Batchlume opens sources read-only, never uses a queued source path as an output destination, and writes through a verified temporary file before the final rename. Collision handling offers skip, keep both, overwrite or ask. A run ends with per-file statuses, a results screen and an optional CSV report; presets and history stay local.

## A realistic ecommerce workflow

The release demo followed eight generated ecommerce product images: mug, lamp, headphones, tote, notebooks, candle, skincare set and a small product shot. They mixed PNG and JPEG sources at different sizes, yet all eight were Ready against a custom preset called "Ecommerce square kit".

<figure class="article-figure">
  <picture>
    <source type="image/avif" srcset="/batchlume/01-dashboard-792.avif 792w, /batchlume/01-dashboard-1584.avif 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" />
    <img src="/batchlume/01-dashboard-1584.webp" srcset="/batchlume/01-dashboard-792.webp 792w, /batchlume/01-dashboard-1584.webp 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" width="1584" height="900" alt="Batchlume Queue screen with eight ecommerce product images marked Ready, a batch counter showing 8 of 50 images, an output summary and Preview and Process buttons." loading="eager" decoding="async" />
  </picture>
  <figcaption>The Queue shows eight mixed PNG and JPEG product images in the Free edition. The summary strip reports the active preset: Fit 1080&times;1080, 1:1 crop, JPEG quality 82, text watermark and rename.</figcaption>
</figure>

The workflow answered five questions at once: fit each image inside 1080 by 1080, crop to 1:1, export JPEG at quality 82, add the text "Batchlume Demo" bottom-right at 4% size, 55% opacity and a 3% margin, and rename outputs with a `shop-` prefix and `-1080` suffix.

<figure class="article-figure">
  <picture>
    <source type="image/avif" srcset="/batchlume/02-workflow-792.avif 792w, /batchlume/02-workflow-1584.avif 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" />
    <img src="/batchlume/02-workflow-1584.webp" srcset="/batchlume/02-workflow-792.webp 792w, /batchlume/02-workflow-1584.webp 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" width="1584" height="900" alt="Batchlume Workflow screen showing text watermark controls with Batchlume Demo text, bottom-right position, 4 percent size, 55 percent opacity, 3 percent margin, and rename prefix shop- with suffix -1080." loading="lazy" decoding="async" />
  </picture>
  <figcaption>The Workflow tab makes each decision visible and editable. This demo set a bottom-right text watermark and a shop- prefix with a -1080 suffix; the persistent summary bar shows the complete pipeline at all times.</figcaption>
</figure>

Preview is the useful part. Batchlume renders source and encoded output independently so you can check framing, watermark legibility and output weight before writing anything. The capture below shows a separate preview of a mug source at 1200 by 1500 pixels and 125 KB beside its actual JPEG result at quality 86, estimated at 58.7 KB.

<figure class="article-figure">
  <picture>
    <source type="image/avif" srcset="/batchlume/03-preview-before-after-792.avif 792w, /batchlume/03-preview-before-after-1584.avif 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" />
    <img src="/batchlume/03-preview-before-after-1584.webp" srcset="/batchlume/03-preview-before-after-792.webp 792w, /batchlume/03-preview-before-after-1584.webp 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" width="1584" height="900" alt="Batchlume side-by-side preview comparing a ceramic mug source image with the encoded JPEG result, with a result panel showing 1200 by 1500 pixels, JPEG format, estimated size 58.7 KB and quality 86." loading="lazy" decoding="async" />
  </picture>
  <figcaption>The Pro side-by-side preview compares the source with the actual encoded JPEG, not a drawn approximation. The result panel reports dimensions, format, estimated size and the quality setting used.</figcaption>
</figure>

The completed run saved all eight images with 0 skipped, 0 failed and 400 KB saved; outputs such as `shop-ceramic-mug-oat-1080.jpg` landed around 36 to 50 KB each. Your savings depend on source dimensions, detail and quality.

<figure class="article-figure">
  <picture>
    <source type="image/avif" srcset="/batchlume/04-results-792.avif 792w, /batchlume/04-results-1584.avif 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" />
    <img src="/batchlume/04-results-1584.webp" srcset="/batchlume/04-results-792.webp 792w, /batchlume/04-results-1584.webp 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" width="1584" height="900" alt="Batchlume Results screen showing 8 saved, 0 skipped, 0 failed and 400 KB space saved, followed by eight saved output rows with file paths and sizes." loading="lazy" decoding="async" />
  </picture>
  <figcaption>The completed demo run saved all eight outputs and reported 400 KB saved. Each row keeps the source name visible alongside the output path and final size.</figcaption>
</figure>

Pro adds two scaling paths. Multiple output profiles write a master and derivatives in one pass: the capture below sets Web 1200, Social 1080 and Thumbnail 400 with separate `-web`, `-social` and `-thumb` suffixes and separate JPEG qualities. Watch Folder monitors a local folder and processes new stable images with a saved workflow, with content-hash dedupe, retries and output-subtree exclusion. Monitoring runs only while Batchlume is open; Start on launch is available to verified Pro users.

<figure class="article-figure">
  <picture>
    <source type="image/avif" srcset="/batchlume/07-multi-output-workflow-792.avif 792w, /batchlume/07-multi-output-workflow-1584.avif 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" />
    <img src="/batchlume/07-multi-output-workflow-1584.webp" srcset="/batchlume/07-multi-output-workflow-792.webp 792w, /batchlume/07-multi-output-workflow-1584.webp 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" width="1584" height="900" alt="Batchlume workflow editor showing three enabled output profiles: Web 1200 with a -web suffix and JPEG quality 80, Social 1080 with -social and quality 82, and Thumbnail 400 with -thumb and quality 75." loading="lazy" decoding="async" />
  </picture>
  <figcaption>One Pro workflow can write a master and web-sized copies in a single pass. These three profiles target 1200 px, 1080 px and 400 px outputs with separate suffixes and JPEG qualities.</figcaption>
</figure>

<figure class="article-figure">
  <picture>
    <source type="image/avif" srcset="/batchlume/06-watch-folder-automation-792.avif 792w, /batchlume/06-watch-folder-automation-1584.avif 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" />
    <img src="/batchlume/06-watch-folder-automation-1584.webp" srcset="/batchlume/06-watch-folder-automation-792.webp 792w, /batchlume/06-watch-folder-automation-1584.webp 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" width="1584" height="900" alt="Batchlume Automation screen showing an active local Watch Folder rule called Ecommerce drops to Web JPEG, Monitoring status, Include subfolders, and counters showing 1 processed, 0 failed and 0 skipped." loading="lazy" decoding="async" />
  </picture>
  <figcaption>The Pro Automation screen shows a real local Watch Folder rule in its Monitoring state after processing a dropped image. The rule processes new stable images only while Batchlume is open.</figcaption>
</figure>

For scripts, Pro includes `batchlume-cli.exe`, which reuses the same engine, export pipeline and licence cache. It supports validation, dry runs, JSON output, recursion, collision policies and documented exit codes. The captured demo processed six WebP files at quality 80 with zero failures.

<figure class="article-figure">
  <picture>
    <source type="image/avif" srcset="/batchlume/10-cli-792.avif 792w, /batchlume/10-cli-1584.avif 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" />
    <img src="/batchlume/10-cli-1584.webp" srcset="/batchlume/10-cli-792.webp 792w, /batchlume/10-cli-1584.webp 1584w" sizes="(max-width: 899px) calc(100vw - 40px), 720px" width="1584" height="900" alt="Windows PowerShell window showing Batchlume CLI validating a workflow and processing six images to WebP at quality 80, with six OK lines, output bytes, duration and a Completed message." loading="lazy" decoding="async" />
  </picture>
  <figcaption>The real batchlume-cli.exe validating a saved workflow and processing six WebP files from PowerShell, with per-file results and summary counts.</figcaption>
</figure>

## Free vs Pro

The Free edition is a complete basic workflow, not a timed demo. It handles up to 50 images per batch; extra images stay queued so you can remove saved items and continue. Free includes basic resize, five centre crop ratios (1:1, 4:5, 3:2, 16:9, 9:16), JPEG/PNG/WebP/BMP/TIFF output, quality controls, text watermark, prefix/suffix/sequence rename, built-in presets plus three custom presets, real preview, safe export and 20 history records. There is no Batchlume watermark on Free output, no ads and no account.

Pro removes the batch cap and adds the controls that matter for regular production work.

<div class="table-wrap responsive-table-wrap" tabindex="0" role="region" aria-label="Batchlume Free and Pro feature comparison">
<table class="responsive-table">
<thead>
<tr><th scope="col">Capability</th><th scope="col">Free</th><th scope="col">Pro Lifetime</th></tr>
</thead>
<tbody>
<tr><th scope="row">Batch size</th><td data-label="Free">Up to 50 images per batch; excess stays queued</td><td data-label="Pro Lifetime">No artificial batch cap; practical limits depend on device memory, disk and time</td></tr>
<tr><th scope="row">Resize, crop and padding</th><td data-label="Free">Basic resize and five centre crop ratios</td><td data-label="Pro Lifetime">Custom crop ratio and anchor, fill/exact resize, padding/canvas, upscale and stretch controls</td></tr>
<tr><th scope="row">Compression</th><td data-label="Free">Quality controls for supported output formats</td><td data-label="Pro Lifetime">Best-effort target file size for JPEG and WebP, with honest met/not-met reporting</td></tr>
<tr><th scope="row">Watermark and filenames</th><td data-label="Free">Basic text watermark; prefix, suffix and sequence rename</td><td data-label="Pro Lifetime">Logo watermark, advanced placement, rotation, tiling and filename tokens</td></tr>
<tr><th scope="row">Presets and outputs</th><td data-label="Free">Built-in presets and up to 3 custom presets</td><td data-label="Pro Lifetime">Unlimited custom presets, up to 3 extra output profiles and source-subfolder preservation</td></tr>
<tr><th scope="row">Preview, history and portability</th><td data-label="Free">Real preview and 20 local history records</td><td data-label="Pro Lifetime">Side-by-side preview, JSON workflow import/export and history up to 500 records</td></tr>
<tr><th scope="row">Automation</th><td data-label="Free">None</td><td data-label="Pro Lifetime">Watch Folder while Batchlume is open, plus batchlume-cli.exe automation</td></tr>
</tbody>
</table>
</div>

### Price and licensing

The Store listing is a free download. In the US market on 25 December 2026, the optional "Batchlume Pro Lifetime" add-on was listed at **US$14.49** as a one-time durable purchase with no subscription. Microsoft Store localizes pricing by market, so the Store or in-app upgrade screen is authoritative for your region. Microsoft handles payment and licence verification; Batchlume never sees payment details. A verified Pro licence works offline for up to 30 days before rechecking with the Store.

## Local-first by design

Batchlume processes images on your PC: decoding, transforms, encoding, thumbnails, metadata reads and text watermark rasterisation all happen locally. There is no Batchlume backend, cloud database, account system, analytics or telemetry SDK and no crash-reporting SDK. The only network path is the Windows Store bridge for optional Pro queries, purchase and licence rechecks; Free image processing does not depend on Store availability.

Settings, presets, history, Watch Folder rules and the licence cache live in local SQLite under `%APPDATA%\Batchlume\Batchlume` (or the packaged equivalent). History stores paths and results, not pixels, and logs are local and bounded. The [Batchlume Privacy Policy](/privacy/batchlume) explains the details, including uninstall behaviour; TinkerFern's website practices are covered by the [TinkerFern privacy policy](/privacy).

## How Does Batchlume Compare With Other Image Tools?

Batchlume is not the broadest batch image utility. XnConvert, FastStone Photo Resizer, BatchPhoto and Caesium each have a different centre of gravity. The table compares only facts confirmed on official sources checked on **25 December 2026**. "Not verified" means the reviewed official page did not establish the detail, not that the product cannot do it. Features and prices change; check each vendor before buying.

<div class="table-wrap responsive-table-wrap" tabindex="0" role="region" aria-label="Comparison of Batchlume, XnConvert, FastStone Photo Resizer, BatchPhoto and Caesium">
<table class="responsive-table responsive-table--matrix">
<colgroup><col style="width:18%"><col style="width:16%"><col style="width:37%"><col style="width:29%"></colgroup>
<thead>
<tr><th scope="col">Tool</th><th scope="col">Platforms</th><th scope="col">Batch workflow and automation</th><th scope="col">Free tier, price and licence (checked 25 Dec 2026)</th></tr>
</thead>
<tbody>
<tr><th scope="row">Batchlume</th><td data-label="Platforms">Windows 10/11 x64 via Microsoft Store</td><td data-label="Batch workflow and automation">Resize, crop, convert, compress, watermark and rename; real encoded preview; text watermark in Free, logo/advanced watermark and filename tokens in Pro. Watch Folder and CLI in Pro; Watch Folder runs while the app is open.</td><td data-label="Free tier, price and licence">Free: 50 images per batch, 3 custom presets, 20 history records. Pro Lifetime: one-time durable add-on, US$14.49 in the US Store; localized by market; no subscription.</td></tr>
<tr><th scope="row">XnConvert</th><td data-label="Platforms">Windows, macOS and Linux</td><td data-label="Batch workflow and automation">80+ actions including resize, crop, rotate, colour adjustments, filters and watermark; 500+ read and about 70 write formats. Watch folders; command line via the separate NConvert companion. Batch rename Not verified on the reviewed page.</td><td data-label="Free tier, price and licence">Free for private, educational and non-profit use; commercial licence for company use. Official table lists €15.00 for one licence, with volume tiers; no subscription stated.</td></tr>
<tr><th scope="row">FastStone Photo Resizer</th><td data-label="Platforms">Windows downloads (installer or portable)</td><td data-label="Batch workflow and automation">Convert, rename, resize, crop, rotate, colour depth/effects, text/watermark and border; sequential numbering and search-and-replace renaming. Folder watch and CLI Not verified.</td><td data-label="Free tier, price and licence">Free for personal and educational use; commercial licence US$19.95 one-time lifetime licence.</td></tr>
<tr><th scope="row">BatchPhoto</th><td data-label="Platforms">Windows and macOS</td><td data-label="Batch workflow and automation">170+ formats including RAW, resize, crop, rotate, rename, date stamp, touch-up, effects and filters; the purchase page presents text/logo watermarking with Pro. Folder watch and scripts are presented with Enterprise.</td><td data-label="Free tier, price and licence">Free trial of the fully featured app. Home US$29.95, Pro US$49.95 and Enterprise US$129.95 listed sale prices; lifetime licence, no subscription; 12 months of free updates.</td></tr>
<tr><th scope="row">Caesium</th><td data-label="Platforms">Windows 10 (1809+) and macOS 12+ desktop downloads; separate command-line tool</td><td data-label="Batch workflow and automation">Compression-focused JPG, PNG and WebP workflow with real-time preview, metadata options and folder-structure support. CaesiumCLT command-line tool; folder watch, watermark and rename Not verified.</td><td data-label="Free tier, price and licence">Free software with optional donations; source code published on GitHub under GPL-3.0.</td></tr>
</tbody>
</table>
</div>

### Which tool should you choose?

- **Choose Batchlume** for a focused Windows product-image pipeline with actual encoded previews, multi-output profiles and Watch Folder or CLI automation under a one-time Pro add-on. It is also the only tool here whose launch verification covered a no-account, local-only processing claim and a dedicated privacy policy.
- **Choose XnConvert** for breadth: 80+ actions, hundreds of formats, Windows/macOS/Linux and watch folders. Commercial use requires a separate licence.
- **Choose FastStone Photo Resizer** for a compact Windows converter, resizer and renamer with folder-structure support and a US$19.95 one-time commercial licence. Official pages did not document folder-watch or CLI automation.
- **Choose BatchPhoto** for RAW, touch-up, filters and a broader photographic toolkit on Windows or macOS. Folder monitoring and scripts are presented with Enterprise; a fully featured trial is available.
- **Choose Caesium** if compression is the main job and you want free, open-source GUI or command-line tools. Its official material focuses on compression rather than a wider crop, watermark and rename workflow.

Batchlume's edge is not filter count. It is the combination of Store installation, a narrow workflow-first interface, real preview, safe source handling, multi-output exports and Watch Folder or CLI automation under a one-time Pro add-on.

## Who Batchlume is for, and when to choose something else

Batchlume fits people who repeatedly prepare product listings, blog images, social crops or client folders on Windows and want the same settings applied predictably: small ecommerce teams, content creators, photographers exporting consistent proofs or web copies, and businesses preferring local processing and a one-time purchase.

It is not a full photo editor. RAW development, AI background removal, AI upscaling, HEIC/HEIF and AVIF input, macOS, Linux and mobile are outside the product. If you need those or hundreds of formats, a tool above may fit better. For a quick browser task, [TinkerFern's Image Studio](/tools/image-compressor) handles compression, resizing, format conversion, plain-background removal and batch ZIP export locally, and the [image formats guide](/guides/image-formats-explained) explains output formats.

## Availability and download

Batchlume is available from Microsoft Store as a free download for Windows 10 and Windows 11 x64. The listing checked on 25 December 2026 showed a release date of 24 December 2026. It is published by XingZhuang and its Store listing links to tinkerfern.work. The optional Pro Lifetime add-on is handled by Microsoft Store; the current Store package is 1.1.1, while the screenshots here were captured from 1.1.0. See the [Batchlume product page](/apps/batchlume) for features, screenshots and the Free vs Pro comparison. If your sources are iPhone HEIC files, convert them first with the local [HEIC to JPG tool](/tools/heic-to-jpg).

<div class="batchlume-cta batchlume-cta--end">
  <p class="batchlume-cta__eyebrow">Official Microsoft Store listing</p>
  <p class="batchlume-cta__title">Download Batchlume or compare editions</p>
  <p class="batchlume-cta__copy">The Store listing opens in a new tab. The Free edition is free; the in-app upgrade screen shows your localized Pro Lifetime price.</p>
  <a class="btn btn-primary" href="https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&amp;gl=VN&amp;utm_source=tinkerfern&amp;utm_medium=website&amp;utm_campaign=batchlume_article_bottom" target="_blank" rel="noopener noreferrer">Get Batchlume on Microsoft Store <span class="visually-hidden">(opens in a new tab)</span></a>
</div>

## Final thoughts

Batchlume is a sensible addition to the Windows batch-image toolbox because it stays clear about what it is: a local-first workflow tool for repeatable jobs, not a subscription photo suite. Free is usable for small batches, Pro Lifetime is a one-time purchase with a clear feature boundary, and preview plus safe export put trust ahead of flashy automation.

For data-handling details, read the [Batchlume Privacy Policy](/privacy/batchlume). Related TinkerFern guides cover [image compression basics](/guides/image-compression-basics), [compressing to 100 KB](/guides/compress-image-to-100kb) and [removing EXIF metadata](/guides/remove-exif-metadata).

### Official sources checked

- [Microsoft Store - Batchlume listing](https://apps.microsoft.com/detail/9n7dw44s6h13?hl=en-US&gl=US&utm_source=tinkerfern&utm_medium=website&utm_campaign=batchlume_article_source) and the Store add-on list checked on 25 December 2026.
- Batchlume 1.1.0 and 1.1.1 source, release notes, privacy audit and screenshot manifest in the product repository; [Batchlume Privacy Policy](/privacy/batchlume).
- [XnConvert official page](https://www.xnview.com/en/xnconvert/) and [NConvert official page](https://www.xnview.com/en/nconvert/).
- [FastStone Photo Resizer official page](https://www.faststone.org/FSResizerDetail.htm), [download page](https://www.faststone.org/FSResizerDownload.htm) and [licensing/order page](https://www.faststone.org/order.htm).
- [BatchPhoto official site](https://www.batchphoto.app/), [features](https://www.batchphoto.com/features.html), [purchase page](https://www.batchphoto.com/purchase.html) and [comparison chart](https://www.batchphoto.com/comparison.html).
- [Caesium official page](https://saerasoft.com/caesium), [Caesium online compressor](https://www.caesium.app/) and [official GitHub repository](https://github.com/Lymphatus/caesium-image-compressor).
