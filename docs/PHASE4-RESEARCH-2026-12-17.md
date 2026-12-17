# Phase 4 research and licensing notes (2026-12-17)

Scope: research only before coding new Phase 4 tools. No Phase 4 tool pages were added in this cycle; the notes below are the evidence base and decision record for the next cycle.

## 1. Apple app icon and Icon Composer (iOS 26 / iOS 27 cycle)

Accessed 2026-12-17 via web search / Apple Developer documentation:

- **Icon Composer** creates a single multilayer `.icon` file used by Xcode for iOS, iPadOS, macOS, watchOS and App Store. It replaces the old asset-catalog icon when added to a project. Layers sit on the z-plane back to front; do not bake masks, rounded corners, shadows, specular highlights or system Liquid Glass effects into artwork.
- **Canvas sizes:** 1024 × 1024 px for iPhone, iPad, macOS and visionOS; 1088 × 1088 px for Apple Watch. Use Apple Design Resources templates for the current grid/shape rather than recreating masks.
- **Appearances:** iOS/iPadOS/macOS support Default (light), Dark, clear light, clear dark, tinted light and tinted dark; the system can auto-generate variants when you only supply a single 1024 px image, but custom variants need to stay recognizably consistent. Dark icons should be more subdued; clear/tinted icons are more subdued still.
- **Shape:** Supply unmasked square artwork; the system applies the platform mask (rounded rectangle for iOS/iPadOS/macOS; circle for visionOS/watchOS).
- **App Store Connect validation:** the App Store icon is 1024 × 1024 px; Apple rejects transparent icons / alpha channels with ITMS-90717. Export opaque PNG with alpha removed and no pre-rounded corners. Apple HIG lists color spaces sRGB, Gray Gamma 2.2 and Display P3 (wide-gamut on Apple platforms).
- **Preflight implications for a future packager:** require opaque default App Store PNG; check alpha; check square 1024 × 1024; warn on text/thin lines and pre-rounded corners; preview default/dark/mono/clear/tinted masks; produce Xcode-compatible sizes and separate Android/PWA assets; display official source links and last-verified date on the page.

Primary references:
- https://developer.apple.com/documentation/xcode/creating-your-app-icon-using-icon-composer
- https://developer.apple.com/design/human-interface-guidelines/app-icons
- https://developer.apple.com/documentation/xcode/configuring-your-app-icon
- https://developer.apple.com/icon-composer/

## 2. Android adaptive / monochrome icons (including Android 16 QPR2 theming)

Accessed 2026-12-17 via Android Developers documentation:

- Adaptive icons use separate **foreground** and **background** layers, vector preferred, both sized **108 × 108 dp**.
- Keep essential artwork inside the centered **66 × 66 dp safe zone**. The outer 18 dp on each side is reserved for OEM mask shapes, parallax/pulsing effects and clipping. (Note: Android's `AdaptiveIconDrawable` API reference also describes the inner 72 × 72 dp appearing within the viewport; the design guidance and Codelab say 66 × 66 dp safe zone. Use 66 × 66 dp as the conservative preflight limit and document the spec ambiguity.)
- For **monochrome/themed icons** (Android 13 / API 33+), add a `<monochrome>` drawable to the `<adaptive-icon>` XML (same 108 × 108 canvas, single-color flat silhouette inside the same 66 dp safe zone). The system applies the user's wallpaper/theme tint; only alpha/shape matters in the monochrome layer.
- Android 16 QPR2 documentation and developer community reports indicate automatic theming for apps without a monochrome layer; shipping an explicit monochrome drawable remains the reliable way to control the silhouette. Google's Apps Experience Program guidance also expects a monochrome layer.
- **Preflight implications:** validate foreground safe zone, background full-bleed 108 canvas, monochrome contrast/silhouette, and mask previews (circle, squircle, rounded square); export mipmap densities or vector drawables plus XML; flag fine strokes/text.

Primary references:
- https://developer.android.com/develop/ui/compose/system/icon_design_adaptive
- https://developer.android.com/reference/android/graphics/drawable/AdaptiveIconDrawable
- https://codelabs.developers.google.com/design-android-launcher

## 3. OCR (Image/PDF to text) licensing and browser constraints

Accessed 2026-12-17 via web search:

- **Tesseract.js** is Apache-2.0; Tesseract OCR core and tessdata language data (`tessdata_fast`/`tessdata_best`) are also Apache-2.0. This is compatible with a commercial ad-supported site if notices/attribution are included.
- Tesseract.js does **not** accept PDFs directly: render PDF pages locally (PDF.js already a dependency, Apache-2.0) to canvas/image data, then OCR those bitmaps. OCR must be lazy-loaded only when invoked, run in a Web Worker, and terminate/recreate the worker after memory-heavy jobs.
- Language/data files add weight; use `tessdata_fast` or compact traineddata, cache locally (IndexedDB/Cache API with user-visible size), and never upload images or extracted text.
- Recommended as a later phase with explicit accuracy/limitations copy; do not claim perfect OCR or OCR for arbitrary scripts.

Primary references:
- https://github.com/naptha/tesseract.js (Apache-2.0)
- https://github.com/tesseract-ocr/tesseract (Apache-2.0)
- https://github.com/tesseract-ocr/tessdata_fast

## 4. HEIC / HEIF to JPG in the browser

Accessed 2026-12-17:

- Safari 17+ can natively decode HEIC via the browser; Chrome/Edge/Firefox generally cannot. Try `createImageBitmap(file)` first, then lazy-load a decoder only when needed.
- **libheif-js** (WASM build of libheif) is **LGPL-3.0** (libde265 also LGPL-3.0). LGPL is acceptable for a commercial site only if the library is shipped unmodified in a way users can replace, with license notices and corresponding source links: keep `libheif.js`/`libheif.wasm` as separate lazy-loaded assets, not inlined/bundled into site code; publish license text and source links. Do not use AGPL code.
- Decode inside a Web Worker; a large photo can need hundreds of MB and WASM memory does not shrink reliably, so terminate the worker after the batch.
- Detect HEIC by `ftyp` brands rather than filename/MIME; distinguish AVIF brands (`avif`) which browsers may handle natively. Re-encode through canvas to JPG/PNG/WebP so EXIF/GPS is dropped; state that clearly.
- This is a good candidate for the next cycle (one high-demand tool) with license/notice page updates and `THIRD_PARTY_NOTICES.md` additions.

Primary references:
- https://github.com/kirilv/libheif-js (LGPL-3.0 wrapper for libheif)
- https://github.com/strukturag/libheif (LGPL-3.0)
- https://github.com/strukturag/libde265 (LGPL-3.0)

## 5. PDF compression, metadata and verified redaction

Accessed 2026-12-17:

- **pdf-lib** (MIT) can create/modify/copy pages, merge, rotate and save PDFs, but its own docs note it cannot extract plain page text outside form fields. Deep redaction of text inside page content streams is **not** a simple pdf-lib operation; simply drawing a black rectangle is not redaction and can leave selectable text underneath.
- **PDF.js** (Apache-2.0) can extract text layers for verification; true redaction needs removing/rewriting content-stream text operators and images (or a dedicated redaction engine). Any future tool must either (a) implement actual removal and re-extract remaining text count to verify zero, or (b) explicitly refuse to label overlay-only output as redacted.
- PDF compression: qpdf (Apache-2.0; confirm exact version/license from the package before shipping) can optimize streams in native/WASM builds but browser WASM packaging is heavy and compression ratios depend heavily on source PDF (already-optimized/scanned image PDFs may barely shrink). A future tool must show before/after size honestly and explain it cannot magically compress already-compressed scans.
- Metadata inspection: PDF document info/XMP metadata can be read via pdf-lib/PDF.js; Office document metadata/comments/revisions requires separate parsers and should not be claimed until implemented.
- Recommendation: share-safe metadata inspector for images/PDF text-layer audit is a strong next-cycle candidate; defer full PDF redaction or PDF compressor until a vetted browser engine/license is selected.

Primary references:
- https://github.com/hopding/pdf-lib (MIT; limitation noted in README)
- https://github.com/mozilla/pdf.js (Apache-2.0)
- https://qpdf.readthedocs.io/ (qpdf docs; verify current license in source repo)
- https://github.com/qpdf/qpdf

## 6. Deferred Phase 4 high-demand utilities (staggered rule)

Per the “max 1–2 new high-demand tools per cycle” rule, none were added in this cycle. Recommended order for future cycles:

1. **Regex Tester + Cron Explainer** — pure JS/TS, no new dependency or licence risk; make explanation readable (not just match highlighting) and keep inputs local.
2. **HEIC to JPG** — highest user demand but requires LGPL notice/replaceable-WASM compliance, local worker, and format detection; ship only after adding licence page/notices.
3. **Large CSV Viewer & Filter** — reuse existing CSV parser with Web Worker + virtualized rows; pair with existing JSON↔CSV engine.
4. **PDF Compressor** — requires careful engine choice and honest limits for scanned PDFs.
5. **Local OCR** — Apache-2.0 Tesseract.js + PDF.js; lazy worker/model loading; keep initial bundle untouched.
6. **Share-safe Metadata Inspector** — extend existing EXIF viewer; add PDF metadata/text audit and later verified redaction only if technically correct.
7. **App Icon & Store Asset Preflight** — spec-driven packager (Apple/Android rules above), likely high value but needs careful image generation and UI previews.

Deferred items already identified in the master brief: timezone meeting planner, invoice PDF generator, SVG optimizer, video compression helper, background removal (licence/quality review first).
