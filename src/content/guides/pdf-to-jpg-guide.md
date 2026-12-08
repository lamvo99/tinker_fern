---
title: 'How to convert PDF pages to JPG without uploading'
seoTitle: 'PDF to JPG Without Uploading'
description: 'Render PDF pages as JPG or PNG at the right resolution, choose a page range, and keep the document on your device.'
category: workflow
relatedTools: ['pdf-to-jpg', 'pdf-to-text', 'organize-pdf', 'image-compressor']
reviewed: '2026-12-08'
order: 21
---

A PDF page is a layout, not an image. Converting it to JPG means rendering that layout at a chosen resolution. The result is convenient for slides, previews and print shops, but it is a raster copy: text stops being selectable and the page can no longer reflow.

## Choose the resolution first

PDF resolution is measured in DPI (dots per inch). A page has a physical size in points, with 72 points per inch. Rendering at 150 DPI produces roughly twice the pixels of 72 DPI in each dimension.

- **96 DPI** is fine for a quick screen preview.
- **150 DPI** is a good default for documents and email.
- **300 DPI** is for print, and it produces large images and high memory use.

A 300 DPI A4 page is about 2480×3508 pixels. Fifty pages at that size can exhaust memory in a browser tab. Render a range instead of the whole document when the file is large.

## Page ranges and order

Use a range such as `1-3,5,8-10` to render only the pages you need. The output ZIP contains one image per page in the order you selected. If you need a different page order in the PDF itself, use the [Organize PDF tool](/tools/organize-pdf) first, then render.

## JPG or PNG?

JPG is smaller for photos and scanned pages, with quality control. PNG is lossless and better for screenshots, diagrams and text with sharp edges, but the files are larger. A rendered page with small text usually looks cleaner in PNG at the same DPI.

## What is lost

- **Text selection.** The page becomes pixels; copy and search no longer work.
- **Links and forms.** They are not part of a flat image.
- **Accessibility.** Screen readers cannot read the image text. Keep the PDF or provide OCR/tagged HTML.
- **Vector sharpness.** Zooming reveals pixels instead of crisp outlines.

If you need the words, use the [PDF to Text extractor](/tools/pdf-to-text) instead. If the PDF is a scan, neither tool creates text; that requires OCR.

## A local rendering workflow

The [PDF to JPG converter](/tools/pdf-to-jpg) renders pages in the browser at 96, 150 or 300 DPI and packages JPG or PNG files into a ZIP. The PDF is not uploaded. For a smaller share image, run the result through the [image compressor](/tools/image-compressor).

## Verify the output

Open the ZIP and check the first and last pages, the page count and the orientation. A rotated page in the source should stay rotated in the image. If a page is blank, check whether it is a scanned page with a white background or a page that failed to render.

Further reading: ISO 32000 for PDF page geometry and the PDF.js rendering model.
