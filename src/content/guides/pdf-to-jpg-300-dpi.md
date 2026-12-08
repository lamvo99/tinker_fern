---
title: 'PDF to JPG at 300 DPI: when resolution matters'
seoTitle: 'PDF to JPG at 300 DPI'
description: 'How DPI maps to pixels for A4 and Letter pages, when 300 DPI is worth the memory, and when 150 DPI or 96 DPI is the better choice.'
category: images
relatedTools: ['pdf-to-jpg', 'image-resizer', 'image-compressor']
reviewed: '2026-12-09'
order: 26
---

Converting a PDF page to an image means choosing a resolution. The number people reach for is 300 DPI, but that is a print standard, not a universal default. The right value depends on whether the image will be printed, read on screen, or passed to another tool.

## DPI is a conversion factor

PDF pages are measured in points, and there are 72 points per inch. Rasterising at 300 DPI therefore produces about 300 ÷ 72 ≈ 4.17 pixels for every PDF point. The output size is:

```text
pixels = inches × DPI
```

| Page size            | 96 DPI     | 150 DPI     | 300 DPI     |
| -------------------- | ---------- | ----------- | ----------- |
| A4 (8.27 × 11.69 in) | 794 × 1123 | 1240 × 1754 | 2480 × 3508 |
| Letter (8.5 × 11 in) | 816 × 1056 | 1275 × 1650 | 2550 × 3300 |

A 300 DPI A4 page is roughly 8.7 megapixels. That is fine for one page on a desktop, but it is heavy for a phone and very heavy for a 200-page document.

## When 300 DPI is worth it

- The image will be printed at full page size.
- A reviewer needs to zoom into small text or a diagram.
- The image will be OCR'd and the source text is small.
- The output is an archival copy where detail matters more than file size.

## When a lower value is better

- **96 DPI** is enough for a thumbnail, a chat preview or a quick screen reference.
- **150 DPI** is a good middle ground for reading on a laptop or tablet, and it keeps files and memory manageable.
- **72 DPI** matches the PDF's own point grid and is the lightest option, but text becomes soft when enlarged.

For a web page or an email attachment, 150 DPI is usually the better default. For a print shop, ask which DPI and colour space they require rather than guessing.

## Format and file size

- **JPEG** is smaller and fine for photos and scanned pages. Quality around 80–90 at 300 DPI is usually enough for print.
- **PNG** is lossless and better for line art, charts and text, but a 300 DPI PNG can be several times larger than JPEG.

Rendering every page of a long document at 300 DPI also multiplies memory use. A browser tab holds one canvas per page while it works, so process a page range and avoid running several conversions at once on a low-memory device.

## Check the output

1. Confirm the pixel dimensions match the table above for your page size.
2. Zoom to 100% and check that small text is legible.
3. Check the page orientation; a rotated source page should not arrive sideways.
4. Compare the first and last page numbers with the source range.

The [PDF to JPG converter](/tools/pdf-to-jpg) renders locally at 96, 150 or 300 DPI, supports JPG and PNG, and accepts a page range such as `1-3,5`. It warns that 300 DPI uses more memory, and it rejects encrypted files instead of pretending to open them. If the resulting image is larger than a form allows, pass it through the [image compressor](/tools/image-compressor) afterwards.
