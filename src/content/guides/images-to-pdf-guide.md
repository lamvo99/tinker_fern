---
title: 'How to turn images into a PDF without uploading them'
seoTitle: 'Images to PDF: A Practical Guide'
description: 'Turn photos and scans into a PDF with the right page size, orientation and resolution, then merge files without uploading anything.'
category: workflow
relatedTools: ['jpg-to-pdf', 'merge-pdf', 'image-compressor']
reviewed: '2026-12-03'
order: 10
---

A PDF is a convenient container for a set of pages, but it is not a photo album. Turning images into a PDF means deciding how each image maps onto a page, how much resolution to keep and whether the result needs to be readable or searchable. Those decisions affect file size and usability more than the conversion itself.

## Start with the destination

Ask what will happen to the PDF:

- **Printing.** Keep enough resolution and use a page size that matches the paper.
- **Email or upload.** Reduce dimensions and recompress before building the file.
- **Archiving.** Keep a high-quality master and make a smaller copy for sharing.
- **Accessibility.** An image-only PDF is not searchable or screen-reader friendly; it needs OCR and correct tagging.

The same source images can produce a 3 MB attachment or a 60 MB scan depending on these choices.

## Page size and orientation

PDF page dimensions are measured in points, with 72 points per inch. Two common sizes are:

| Size      | Points    | Approximate inches |
| --------- | --------- | ------------------ |
| A4        | 595 × 842 | 8.27 × 11.69       |
| US Letter | 612 × 792 | 8.5 × 11           |

A portrait photo on a landscape page wastes space; a wide screenshot on a portrait page becomes tiny. “Auto” orientation chooses based on the image shape, while a fixed orientation keeps every page consistent. Fit-to-image avoids both problems but produces pages of different sizes, which can be awkward to print.

Margins matter for printers, which usually cannot reproduce ink to the edge. A small margin is a safe default; “none” is appropriate for a deliberate full-bleed design or a screen-only document.

## Understand effective resolution

Image pixels and PDF points are different units. If a 3000-pixel-wide image is placed across an 8.27-inch A4 page, the effective resolution is about 363 pixels per inch. If the same image is placed across a 16-inch wide page, it drops to about 188 ppi.

For photos, 150–300 ppi at the final printed size is a common target. For line art and text screenshots, sharp edges matter more than raw pixel count, and upscaling does not create detail. The practical move is to resize the source to the dimensions you actually need before creating the PDF. The [Image Studio resize mode](/tools/image-compressor?mode=resize) can do that locally, and the [Image Studio](/tools/image-compressor) can reduce quality without changing dimensions.

## Contain versus cover

Two fitting modes cover most cases:

- **Contain** fits the whole image inside the page. Nothing is cropped, but there may be blank space.
- **Cover** fills the page and crops any overflow. It looks tidy but can cut off faces, captions or the edges of a screenshot.

For documents, contain is usually correct. For a cover page or a photo grid, cover may be intentional. Check the preview before exporting if the image contains important edge content.

## Order, rotation and metadata

Scanned pages often arrive rotated. Apply rotation before building the PDF, then verify the reading order. A PDF’s page order is the order of the file list, not the alphabetical order of filenames, so reorder explicitly.

Most converters re-encode images and strip EXIF metadata, including GPS coordinates. That is usually good for privacy, but it also means the visual result may change if the browser applies an orientation flag differently. Check one portrait photo with an orientation tag before processing a large batch.

Transparency needs a decision. JPEG has no alpha channel, so transparent areas must be flattened onto a background colour. White is the usual choice for documents; black or another colour may be intentional.

## Image-only PDFs are not accessible

A PDF made from photos contains pictures of text, not text. A screen reader cannot read it, search cannot find it, and copy-paste returns nothing. If the document is a contract, receipt or form, run OCR in a trusted tool and add proper tags and a reading order. Conversion alone does not make a document accessible.

The same limitation affects search engines and internal search. If the content must be discoverable, publish the text as HTML as well, or provide an accessible PDF alongside the scan.

## Merging PDFs

Combining existing PDFs is a separate operation from creating pages from images. Page order is preserved within each source file, and files are concatenated in the order you choose. Password-protected files must be unlocked first; silently skipping them produces an incomplete document.

Bookmarks, forms and document-level metadata may not survive a merge. Visual page content usually does. If the PDF contains fillable fields, test the merged copy before sending it.

## A safe local workflow

1. Resize oversized images to the dimensions needed for the page.
2. Compress photos if the file must be emailed.
3. Create the PDF with the correct page size, orientation, margin and fit mode.
4. Review the page order and rotate anything sideways.
5. Merge additional PDFs if needed.
6. Open the result and check the first and last page before sharing.

The [JPG to PDF converter](/tools/jpg-to-pdf) handles the image-to-page step with A4, Letter and fit-to-image presets. The [merge PDF tool](/tools/merge-pdf) combines existing files in a chosen order. Both run in the browser; files are not uploaded.

Further reading: ISO 32000 for the PDF format and the Web Content Accessibility Guidelines for PDF documents.
