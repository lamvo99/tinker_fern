---
title: 'What a favicon needs in 2026'
seoTitle: 'Favicon Sizes and Files Explained'
description: 'A modern favicon is more than a 16px icon. Learn the ICO, PNG, Apple touch icon, manifest and HTML tags that actually matter.'
category: design
relatedTools: ['favicon-generator', 'image-compressor', 'color-palette']
reviewed: '2026-12-28'
order: 20
---

A favicon is the small icon shown in a browser tab, bookmark list, history and sometimes a search result. The old advice was “make a 16×16 .ico”. Modern browsers and devices ask for more, but you do not need dozens of files. A small, well-chosen set is enough.

## The files that matter

- **favicon.ico** with 16, 32 and 48 px images. It is still the safest fallback and is used by older Windows tools.
- **PNG icons** for browsers that prefer PNG and for richer displays.
- **apple-touch-icon.png** at 180×180 for iOS home-screen bookmarks.
- **192×192 and 512×512 PNGs** for the web app manifest on Android.
- **site.webmanifest** to connect the larger icons to the installed app.
- **HTML link tags** so the browser can find the files.

A minimal modern set is therefore an ICO, a 32×32 PNG, a 180×180 Apple icon, 192/512 manifest icons, a manifest and the head snippet.

## Design for small sizes

A detailed logo becomes mud when reduced to 16 px. Start with a mark that has:

- a simple silhouette,
- strong contrast against both light and dark browser chrome,
- no tiny text,
- enough padding so the mark does not touch the edges.

If the brand mark is horizontal, create a square variant for the icon rather than squeezing the full wordmark. Test at 16 px before committing; if you cannot recognise it, simplify.

## Transparency and dark mode

A transparent PNG can look good on a light tab and disappear on a dark one. Test both. A solid background or a mark with its own outline is often more reliable. Some browsers also show favicons on coloured surfaces, so avoid relying on a single background colour.

## ICO, PNG or SVG?

SVG favicons are crisp at any size and can adapt to dark mode with CSS inside the SVG, but support is not universal and the file must be carefully sanitised if it comes from an untrusted source. PNG is the most predictable. ICO remains the compatibility fallback. Shipping PNG + ICO covers the practical cases.

## Caching and updates

Browsers cache favicons aggressively. After replacing one, a hard refresh may not be enough. A versioned filename or a short cache lifetime for the icon helps. If the icon still looks old, check the network panel and the manifest, not just the HTML.

## Generate the set locally

The [Favicon & App Icon Generator](/tools/favicon-generator) starts from a PNG, JPG, WebP or SVG up to 10 MiB and produces three package types locally. **Web favicon** downloads favicon.ico (16/32/48), PNGs at 16, 32, 180, 192 and 512, a manifest and a head snippet. **iOS + Android** downloads a full folder with `android/` mipmaps from ldpi to xxxhdpi, adaptive-icon XML, background colour, Play Store and web icons, plus `ios/AppIcon.appiconset` with `Contents.json` and iTunesArtwork files. **Windows desktop / mascot** downloads `icon.ico`, multi-size icon PNGs, a transparent `mascot.ico` and mascot PNGs, an `icon.rc` resource script and a README. The size slider adds padding or zooms the foreground, and live previews show Android shapes, phone mockups, browser/OS placements and Windows desktop or taskbar previews before you download.

Use the [Image Studio resize mode](/tools/image-compressor?mode=resize) first if the source needs different dimensions, and the [Image Studio convert mode](/tools/image-compressor?mode=convert) if it is not PNG/JPEG/WebP. The [color palette](/tools/color-palette) helps check contrast before you commit to a mark.

## A short checklist

- Square source with padding
- ICO with 16/32/48
- 32×32 PNG
- 180×180 Apple touch icon
- 192 and 512 manifest icons
- Manifest linked from the page
- Head snippet copied correctly
- Tested in light and dark browser chrome
- Cache-busting plan for future updates

Further reading: the Web App Manifest specification and the HTML link element's icon relationships.
