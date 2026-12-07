---
title: 'How to split and merge PDFs without uploading them'
seoTitle: 'Split and Merge PDFs Safely'
description: 'Extract page ranges, reorder files and merge PDFs in the browser. Learn what survives, what is lost and how to verify the output.'
category: workflow
relatedTools: ['split-pdf', 'merge-pdf', 'jpg-to-pdf', 'image-compressor']
reviewed: '2026-12-07'
order: 15
---

Splitting and merging PDFs are simple operations with a few sharp edges. Page ranges are easy to get wrong, encrypted files fail differently in every tool, and forms or bookmarks may not survive a round trip. Doing the work locally also avoids handing a confidential document to an unknown upload service.

## Splitting versus extracting

“Split PDF” can mean two different things:

- **Extract** a subset of pages into one new PDF, for example pages 1-3 and 5.
- **Separate** every page or chapter into individual files, often delivered as a ZIP.

This site currently supports the first operation: one custom selection becomes one PDF. That is enough for removing a cover page, pulling an appendix or sending only the signed pages. If you need one file per page, run the extraction once per page until batch ZIP export is available.

## Page ranges

A useful range syntax is comma-separated numbers and inclusive ranges:

```text
1-3,5,8-10
```

That selects pages 1, 2, 3, 5, 8, 9 and 10. Some tools reorder the output into ascending page order; others preserve the order you typed. Check before relying on `5,1` to reverse a document. The [split PDF tool](/tools/split-pdf) preserves the entered order and rejects out-of-range pages instead of silently clamping them.

Page numbers are 1-based in the interface. Internally, PDF libraries often use 0-based indices; mixing the two is a common source of off-by-one bugs.

## Merging in the right order

When merging, the order of the file list becomes the page order. A file picker may return files alphabetically or in selection order depending on the operating system, so never assume. Reorder explicitly before merging.

If the source files contain different page sizes, the merged document keeps each page’s original dimensions. That is usually desirable, but it can look inconsistent when printed. Normalising page size is a separate layout decision.

## What may be lost

A merge or extraction creates a new PDF. Visual page content is copied, but document-level features may not survive:

- **Forms.** Interactive fields can lose their values or their connection to a form definition.
- **Bookmarks and outlines.** Navigation trees may be dropped.
- **Tags and reading order.** Accessibility structure is often not preserved by simple page copying.
- **Metadata.** Title, author, keywords and XMP data may not carry over.
- **Attachments and signatures.** Embedded files and digital signatures generally do not survive.

If the PDF is a signed contract, do not modify it and expect the signature to remain valid. Any change to the bytes invalidates a cryptographic signature.

## Encrypted and corrupt files

Password-protected PDFs should be rejected clearly, not skipped silently. A merge that quietly leaves out one file is worse than a visible error. Corrupt files should also fail with a message naming the file; a truncated download is a common cause.

Remove the password in a trusted PDF application first, then work on the unlocked copy. Do not send passwords through the same channel as the document.

## Accessibility

A PDF made from scanned images contains pictures of text, not text. Splitting or merging it does not make it searchable or screen-reader friendly. If the document must be accessible, run OCR and add tags and a reading order in a dedicated editor. Provide an HTML version when the content needs to be discoverable on the web.

## A safe local workflow

1. Keep an untouched original.
2. Unlock encrypted files in a trusted application.
3. Extract the pages you need or order the files for merging.
4. Download the new PDF and open it.
5. Check the first page, the last page and the total page count.
6. Verify any forms, links or signatures before sending.

The [split PDF tool](/tools/split-pdf) extracts page ranges, the [merge PDF tool](/tools/merge-pdf) combines files in the order you choose, and the [JPG to PDF converter](/tools/jpg-to-pdf) builds pages from images. All three process files in the browser. If a scanned PDF is too large to share, compress the source images first with the [image compressor](/tools/image-compressor).

Further reading: ISO 32000 for the PDF format and the Web Content Accessibility Guidelines for PDF documents.
