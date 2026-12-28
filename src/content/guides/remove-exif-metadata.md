---
title: 'Remove EXIF and GPS metadata before sharing a photo'
seoTitle: 'Remove EXIF and GPS from Photos'
description: 'Photos can reveal where and when they were taken. Learn what EXIF contains, what re-encoding removes, and how to keep image quality.'
category: images
relatedTools: ['exif-remover', 'image-compressor', 'image-to-base64']
reviewed: '2026-12-08'
order: 19
---

A photo is more than pixels. It can contain the camera model, lens, exposure settings, creation time, a thumbnail and GPS coordinates. Social platforms often strip some of that automatically, but email, cloud links, marketplaces and direct file sharing may not. Removing metadata before sharing is a sensible privacy habit.

## What EXIF can contain

- Camera make and model, lens and serial number.
- Date and time, sometimes with a timezone offset.
- Exposure, aperture, ISO and focal length.
- Orientation, which tells a viewer how to rotate the image.
- GPS latitude, longitude, altitude and speed.
- A small embedded thumbnail, which can survive some edits.
- Software and editing history.

Not every file has all of these. A screenshot usually has very little; a phone photo often has a lot.

## What social media actually does

Many large platforms re-encode uploads and remove most metadata, but this is not a guarantee and differs by platform, file type and upload path. A direct message, a cloud drive link or an email attachment can preserve the original bytes. Treat the file you send as the file the recipient can inspect.

## Re-encoding versus metadata-only removal

There are two common approaches:

1. **Re-encode the pixels.** Draw the image into a canvas and export a new JPEG, PNG or WebP. This removes metadata reliably, but JPEG/WebP suffer a small generation loss.
2. **Remove metadata segments without touching pixels.** A JPEG can be rewritten without its APP1/APP13/COM segments. This preserves quality but requires a format-aware parser and is easier to get wrong.

The [EXIF Metadata Viewer & Remover](/tools/exif-remover) shows the fields it can read and creates a clean copy by re-encoding. JPEG and WebP use 95% quality; PNG is lossless. For archival images, keep the original and share the clean copy.

## Orientation and colour

A phone photo may store its rotation in EXIF rather than rotating the pixels. A good tool applies the orientation before re-encoding, so the clean copy does not appear sideways. Colour profiles are a separate issue: some re-encoders drop them, which can shift colours in wide-gamut images. Check a sample if colour accuracy matters.

## A practical privacy workflow

1. Inspect the metadata before posting.
2. Remove GPS and camera identifiers if they are not needed.
3. Keep a high-quality original offline.
4. Share the clean copy, not the original.
5. Re-check the shared file if the destination is a marketplace or forum.

If you also need a smaller file, use the [Image Studio](/tools/image-compressor) after cleaning, or convert formats with the [Image Studio convert mode](/tools/image-compressor?mode=convert). The [image to Base64](/tools/image-to-base64) tool is for embedding, not for privacy; Base64 is an encoding, not encryption.

## What this does not solve

Metadata removal does not blur faces, remove tattoos or hide identifying reflections. It does not prevent screenshot-based tracking. It also does not make a photo anonymous if the content itself identifies a place or person. Use it as one layer of a broader privacy decision.

Further reading: CIPA DC-008 for EXIF, the IPTC photo metadata standard, and the privacy guidance from the platform you are posting to.
