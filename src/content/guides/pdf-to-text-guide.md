---
title: 'Extract text from a PDF (and when OCR is needed)'
seoTitle: 'Extract Text from PDF: What Works'
description: 'Copy the selectable text layer from a PDF, understand column order, and know when a scanned page needs OCR instead.'
category: workflow
relatedTools: ['pdf-to-text', 'pdf-to-jpg', 'word-counter', 'text-toolkit']
reviewed: '2026-12-08'
order: 22
---

A PDF can contain text in two very different ways. A digital PDF stores glyphs with positions, so a parser can extract the words. A scanned PDF stores a picture of the page, so there is no text to extract until OCR runs.

## The text layer

Digital PDFs usually have a text layer. Each character or text run has a position and a font. A tool reads that layer and reconstructs a string. This is why copying from some PDFs works and from others returns nothing or garbled characters.

The extractor cannot know the author’s intended paragraphs. It sees positions, not semantics. A two-column paper may interleave the columns; a table may come out row by row or cell by cell. Check the result before pasting it into a report.

## Scanned PDFs need OCR

If the PDF is a scan, the text layer is missing. Common signs:

- selecting the page selects the whole page as an image;
- copying returns nothing;
- the file is large relative to its page count;
- zooming shows pixelated text.

OCR (optical character recognition) is a separate process. It analyses the image and guesses characters. Accuracy depends on resolution, language, handwriting and layout. OCR is not part of this extractor, and claiming otherwise would be misleading.

## A practical extraction workflow

1. Choose the page range.
2. Extract the selectable text.
3. Add page markers if you need to cite pages.
4. Compare the first and last page with the PDF.
5. Fix column order or hyphenation manually if needed.
6. Download the TXT or copy it into your editor.

The [PDF to Text extractor](/tools/pdf-to-text) runs PDF.js in the browser and never uploads the file. The [PDF to JPG converter](/tools/pdf-to-jpg) is for page images, not text. After extraction, the [word counter](/tools/word-counter) can check length and the [Text Toolkit](/tools/text-toolkit) can clean spacing or line endings.

## Privacy and limits

PDFs often contain contracts, invoices or personal data. A local extractor avoids sending the file to a server, but the browser still needs enough memory for the document. Password-protected files are rejected; remove the password in a trusted application first.

Text extraction also preserves the source’s mistakes. It does not fix hyphenation, ligatures or unusual fonts. If the output contains odd characters, the PDF may use a custom encoding or a font without a proper Unicode map.

## When to use something else

- **Need searchable pages?** Use OCR and save a new PDF with a text layer.
- **Need to edit the layout?** Use a PDF editor, not an extractor.
- **Need an image of the page?** Use the PDF to JPG converter.
- **Need to reorganise pages?** Use the Organize PDF tool.

Further reading: ISO 32000 for PDF text objects and the PDF.js text-content API.
