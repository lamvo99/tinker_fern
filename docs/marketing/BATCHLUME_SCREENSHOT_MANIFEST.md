# Batchlume Launch Article — Screenshot Manifest

**Manifest date:** 25 December 2026  
**Article route:** `/guides/introducing-batchlume-batch-image-studio`  
**Article source:** `src/content/guides/introducing-batchlume-batch-image-studio.md`  
**Screenshot application version:** Batchlume 1.1.0 (build 2)  
**Capture environment:** Windows 11 Pro 21H2, 1920×1080 physical display at 125% DPI (120 dpi)  
**Capture origin:** Genuine running Batchlume/PowerShell windows captured by the Batchlume release pipeline (`tool/ui_capture.ps1`), recorded in `F:\Application\pixora\docs\STORE_SCREENSHOT_MANIFEST.md`. No mockups, image generation or UI compositing.

## 1. Preservation and optimisation rules

- **Originals preserved untouched** in the Batchlume product repository:
  - raw uncropped captures: `F:\Application\pixora\docs\evidence\store-screenshots\raw\` (1600×900 PNG);
  - Store-ready cropped originals: `F:\Application\pixora\dist\store-assets\screenshots\` (1584×900 PNG; only the invisible 8 px window border was removed with crop `(9,0,1593,900)`, no scaling or content change).
- **Web copies** are in `public/batchlume/` in the TinkerFern repository, generated with `sharp` from the Store-ready 1584×900 PNGs:
  - AVIF quality 55, 1584×900 and 792×450;
  - WebP quality 82, 1584×900 and 792×450;
  - 792×450 is an exact 50% resize of the full 1584×900 frame (aspect ratio preserved, no crop/stretch).
- The article renders each image via `<picture>` with AVIF + WebP `srcset` and explicit `width="1584" height="900"`, `sizes="(max-width: 899px) calc(100vw - 40px), 720px"`, descriptive alt text and a visible caption.
- All seven are placed inside `<figure class="article-figure">`; the first queue screenshot is eager-loaded and the other six are lazy-loaded.
- Original screenshots remain in the product repository; the TinkerFern repo contains only the optimised web derivatives (28 files, 841,905 bytes total).

## 2. Selected screenshots (7)

| # | Article section | Store-ready original (1584×900 PNG) | Raw capture (1600×900 PNG) | Original bytes | SHA-256 of Store-ready PNG |
| --- | --- | --- | --- | --- | --- |
| 1 | Ecommerce workflow — Queue | `F:\Application\pixora\dist\store-assets\screenshots\01-dashboard.png` | `F:\Application\pixora\docs\evidence\store-screenshots\raw\01-dashboard.png` | 132,039 | `bc75bef8f8a1739fe0527d5833ee0e9aee0b4494791e171993697e364eb4a7ad` |
| 2 | Ecommerce workflow — Workflow | `F:\Application\pixora\dist\store-assets\screenshots\02-workflow.png` | `F:\Application\pixora\docs\evidence\store-screenshots\raw\02a-workflow.png` | 95,342 | `3427095d6af19955ecabfdcb0023d2348aeba8e805e3f8ab146453a870d5c73e` |
| 3 | Ecommerce workflow — Preview | `F:\Application\pixora\dist\store-assets\screenshots\03-preview-before-after.png` | `F:\Application\pixora\docs\evidence\store-screenshots\raw\03-preview-side-by-side.png` | 193,760 | `c0c0e920e379a238dda23fb48c96a53e0e50ec96c44bc47cabcf324c62af3526` |
| 4 | Ecommerce workflow — Results | `F:\Application\pixora\dist\store-assets\screenshots\04-results.png` | `F:\Application\pixora\docs\evidence\store-screenshots\raw\04-results.png` | 91,263 | `2471b5cf9a60eb276120f519e252a4db4b9dbd4c8fa5a7ff5be94afcb6069890` |
| 5 | Pro scaling — Multi-output | `F:\Application\pixora\dist\store-assets\screenshots\07-multi-output-workflow.png` | `F:\Application\pixora\docs\evidence\store-screenshots\raw\07-multi-output-workflow.png` | 127,025 | `e56777f86e27686d7ecdfde5e78c79d7ba1b926d28adb4f9ec969ad1265a2f31` |
| 6 | Pro scaling — Watch Folder | `F:\Application\pixora\dist\store-assets\screenshots\06-watch-folder-automation.png` | `F:\Application\pixora\docs\evidence\store-screenshots\raw\06-watch-folder-automation.png` | 111,756 | `d5a096b554bbbfc322a54db81fe44fcbf24e3a8d045d9a0dbaa4d75aeaa87d56` |
| 7 | Pro scaling — CLI | `F:\Application\pixora\dist\store-assets\screenshots\10-cli.png` | `F:\Application\pixora\docs\evidence\store-screenshots\raw\10-cli.png` | 61,688 | `468747c9e744f9a8efa9e8a92b0183995fc5115e88ef0747af199697374a17a7` |

### Alt text and caption record

| # | Web base path | Alt text used in article | Caption summary |
| --- | --- | --- | --- |
| 1 | `/batchlume/01-dashboard` | "Batchlume Queue screen with eight ecommerce product images marked Ready, a batch counter showing 8 of 50 images, an output summary and Preview and Process buttons." | Eight mixed PNG/JPEG product images in Free; summary strip shows Fit 1080×1080, 1:1 crop, JPEG Q82, text watermark and rename. |
| 2 | `/batchlume/02-workflow` | "Batchlume Workflow screen showing text watermark controls with Batchlume Demo text, bottom-right position, 4 percent size, 55 percent opacity, 3 percent margin, and rename prefix shop- with suffix -1080." | Visible/editable watermark and rename controls; persistent summary bar shows the full pipeline. |
| 3 | `/batchlume/03-preview-before-after` | "Batchlume side-by-side preview comparing a ceramic mug source image with the encoded JPEG result, with a result panel showing 1200 by 1500 pixels, JPEG format, estimated size 58.7 KB and quality 86." | Pro side-by-side preview compares source with actual encoded JPEG; result panel shows dimensions, format, estimated size and quality. |
| 4 | `/batchlume/04-results` | "Batchlume Results screen showing 8 saved, 0 skipped, 0 failed and 400 KB space saved, followed by eight saved output rows with file paths and sizes." | Completed demo run saved all eight outputs and reported 400 KB saved; source names, output paths and final sizes are shown. |
| 5 | `/batchlume/07-multi-output-workflow` | "Batchlume workflow editor showing three enabled output profiles: Web 1200 with a -web suffix and JPEG quality 80, Social 1080 with -social and quality 82, and Thumbnail 400 with -thumb and quality 75." | One Pro workflow writes master and web-sized copies in a single pass with separate suffixes and JPEG qualities. |
| 6 | `/batchlume/06-watch-folder-automation` | "Batchlume Automation screen showing an active local Watch Folder rule called Ecommerce drops to Web JPEG, Monitoring status, Include subfolders, and counters showing 1 processed, 0 failed and 0 skipped." | Real local Watch Folder rule monitoring after processing a dropped image; runs only while Batchlume is open. |
| 7 | `/batchlume/10-cli` | "Windows PowerShell window showing Batchlume CLI validating a workflow and processing six images to WebP at quality 80, with six OK lines, output bytes, duration and a Completed message." | Real `batchlume-cli.exe` validating a saved workflow and processing six WebP files from PowerShell with per-file results and summary counts. |

## 3. Optimised web variants

All dimensions preserve the 1584:900 (1.76:1) aspect ratio exactly. Each base has four files:

| # | Base | 1584 WebP (bytes / SHA-256) | 792 WebP (bytes / SHA-256) | 1584 AVIF (bytes / SHA-256) | 792 AVIF (bytes / SHA-256) |
| --- | --- | --- | --- | --- | --- |
| 1 | `01-dashboard` | 57,398 / `c87918424a5282abada12b4cd42575b155871565253dc872d3dacdb5e98d259e` | 22,580 / `9364d0471a15429152804a3ab8a052725eb8fbd0060f9d9bcc53d32933c1bd82` | 30,024 / `e6516ed394adbbc40b3e5115b6331dcaf09c2c70fd7838d3a5b8be8cc43bd8ab` | 14,796 / `513928768086fd02427e324b7ceab1650ba977b9e827902a07c1d91997430f6b` |
| 2 | `02-workflow` | 51,454 / `403faea499fe91c63ce37ef4a0078ce9ce437d8ecf70f82f5d24f177f732c723` | 19,922 / `e040cc34cbd885586c81ba8807f73fcc5bf7ea9480241a8535f008871afa75c3` | 26,743 / `d9f3bb881e5ed50ee6297159f592d68bb7120adfdfd0a363025d07d8694b532c` | 13,478 / `70603d16146cdde8ee64f7c044cb4c78d2ad0be1afd4068743c5481e0ac593ee` |
| 3 | `03-preview-before-after` | 39,896 / `feb04776a149916a72a9fa38891e12b8c4cf897bc0b4b14c3255fe3a37efbd7b` | 15,406 / `71d30bfb9ec4fb63f74e18673f24166d162e142a380e28db66349e9be0e265dd` | 21,756 / `5a0a13b43a39c7d6c2b2c590b66757eda13593f2c3c266bb33461d75ff6d44a2` | 10,473 / `9d34d58dea45383a905080978fc26d6da18234e4c4fdb277a2695367752a7ab2` |
| 4 | `04-results` | 54,502 / `7c5111c89f48b1570c5e5d8e1e3d2e3fbea099c2283e5bcbb2aff17aca1850e7` | 20,900 / `0da613039c93c155d37d9c0438f555c0739688e400a1d534d94fbc621a5c7f1d` | 27,986 / `1ecdbe8ec2848c3945bcb439f01ad87a9dd1e043d9c91b08c6cb3651e4a643a9` | 13,886 / `5cd156d36eb96c5027d85d11f78bc4dbfc53e45523941b32229cd2d9b1c325a1` |
| 5 | `07-multi-output-workflow` | 55,208 / `99bfdc767e5c32590752568e3af57e43ecc33e4b722f214f23d8feb14a1f8181` | 21,248 / `8baaf4314c8960a293a958166a99fd15164b924725db0de7cf5015961a494892` | 29,561 / `5f63db5cf443f3181bbff62b93adcb257591502b7131fa2090265e77a26c2bf9` | 14,496 / `6828eb62ce6502c3c315c6d97b2735652d4d287c166474c8531a6bd26e4ea2e0` |
| 6 | `06-watch-folder-automation` | 52,772 / `554ca5e803ecd2f23205c4bc6a29da77b207745f7b611648ee0195b8cc2d899f` | 20,324 / `eea40d21e9d457df965830ecb0d128a7758a1b96b50e5d44499dc4b92f4c6f05` | 26,136 / `8b67639d1e5df4a0ad1a535cfc791a90747b7e4b2919098ace96e22e52401e0b` | 13,369 / `0f41fcc5f2a8a244b14395b30f4c8f8a611620a3a493c979214a993d2271f78d` |
| 7 | `10-cli` | 76,560 / `33ce86f9c676bc4831f2021385c28e486afa79ca72ed8c3c4d1a1ce8c933c4b8` | 27,486 / `d9ae2e8a90b472701c2959be61f46fa1620871e6990a22d51d155f2382d40978` | 46,474 / `0a140ca8e9ecf0332c0752e5b1c2bb9c899480c2b85883c2cd0cec8d31a63c67` | 17,071 / `1af6b2b20e7b13c40d2f2a11e6272ece52ae64158cdcc39bbd0e9bee3d7d75ae` |

File naming pattern: `<base>-1584.webp`, `<base>-792.webp`, `<base>-1584.avif`, `<base>-792.avif`.

## 4. Review and exclusions

**Selected set review**

- [x] Seven genuine captures, within the requested five-to-eight range.
- [x] Every image has a descriptive alt, visible caption, explicit width/height, AVIF and WebP sources in two sizes.
- [x] Every image is shown in full frame without cropping, stretching or text overlays; `naturalWidth/naturalHeight` ratio matches rendered ratio in the Playwright check.
- [x] All seven load successfully with 0 broken images and 0 console/page errors at 1440, 768 and 390 px.
- [x] Screenshot 08 (Pro upgrade screen showing "Store price unavailable" / add-on not found) was **not used** because it is stale after the Store listing/add-on verification on 25 December 2026.
- [x] Screenshots 05 (Presets) and 09 (Settings) were not used; seven images already cover the queue, workflow, preview, results, multi-output, automation and CLI story without exceeding eight.
- [x] No ratings, fake purchase success, debug overlays, personal user folders or fabricated metrics are present. Demo paths shown in the genuine captures are the generated `release_demo` paths from the product's release evidence.

**Licensing/attribution**

- Screenshots and Batchlume application content are product release evidence supplied from the Batchlume repository for the launch article.
- Article images are served first-party from `https://www.tinkerfern.work/batchlume/...`; no external image hotlinking is used.
