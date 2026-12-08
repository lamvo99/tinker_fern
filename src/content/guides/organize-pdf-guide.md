---
title: 'How to rotate, reorder or delete PDF pages'
seoTitle: 'Rotate, Reorder or Delete PDF Pages'
description: 'Fix sideways scans, move pages or remove blanks without paying for a PDF editor. A practical guide to page organisation and what may be lost.'
category: workflow
relatedTools: ['organize-pdf', 'split-pdf', 'merge-pdf', 'jpg-to-pdf']
reviewed: '2026-12-08'
order: 18
---

A PDF page can be sideways, out of order or completely blank, and the file still opens normally. Fixing those three problems should not require a subscription or an upload. The operation is a page copy: read the source, write the selected pages in a new order and set a rotation.

## Rotate versus rotate the view

There are two different actions in PDF software:

- **Rotate the view** changes only how the current application displays the page. It may not change the file.
- **Rotate the page** changes the page's `/Rotate` entry in the PDF, so the orientation is saved for every viewer.

When a scanned page is sideways, you need the second one. A rotation is usually a multiple of 90°. Applying 90° four times returns to the original orientation. Some tools show a preview and let you drag a page; others only expose page numbers. Both can be correct, but verify the saved result.

## Reorder without changing the source

Reordering creates a new document with pages copied in a different sequence. The original file stays untouched. This matters for contracts: keep the original as the authoritative copy and treat the reorganised file as a derivative.

A reliable workflow:

1. Note the original page numbers.
2. Move pages in the list, not by renaming files.
3. Delete a page only after checking the page count.
4. Create the new PDF.
5. Open it and check the first page, last page and total count.

## Delete a blank or duplicate page

Deleting is a page-level operation, not a text edit. Removing a page also removes its annotations, links and any form fields that live on that page. If the page is a scanned back side, check that no signature or stamp is on it before deleting.

## What may be lost

Copying pages into a new PDF preserves visual content but can drop document-level features:

- bookmarks and outlines,
- interactive form fields,
- embedded files and attachments,
- tags and reading order,
- document metadata and signatures.

A digital signature covers the bytes of the document. Any page operation invalidates it. If a signed contract must remain valid, do not modify it; ask the sender for a corrected copy.

## A local page organiser

The [Organize PDF tool](/tools/organize-pdf) reads the file in the browser, shows one row per page, and lets you rotate, move or delete pages. It rejects encrypted and corrupt PDFs instead of producing a partial file. The [Split PDF tool](/tools/split-pdf) extracts a range into a new document, and the [Merge PDF tool](/tools/merge-pdf) combines files in a chosen order. If the source is a set of images rather than a PDF, the [JPG to PDF converter](/tools/jpg-to-pdf) builds the pages first.

For a quick check, compare the original and output page counts. If the output has fewer pages than expected, a delete removed more than one page or the source contained pages that were not copied.

Further reading: ISO 32000 for the PDF page tree and rotation entry, and the Web Content Accessibility Guidelines for tagged PDF.
