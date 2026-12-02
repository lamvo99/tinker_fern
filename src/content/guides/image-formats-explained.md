---
title: 'Image formats explained: JPG, PNG, WebP and when to use each'
seoTitle: 'Image Formats: JPG, PNG, WebP'
description: 'A practical comparison of JPEG, PNG and WebP for photos, screenshots, transparency and the web, including what conversion loses.'
category: images
relatedTools: ['image-converter', 'image-compressor', 'image-resizer']
reviewed: '2026-12-01'
order: 1
---

Every image you publish is a trade-off between visual quality, file size and compatibility. The three formats most people meet are JPEG, PNG and WebP. They are not interchangeable, and choosing badly is the usual reason a page feels slow or a logo looks muddy.

## JPEG: photographs and smooth gradients

JPEG uses lossy compression. It discards detail the eye is less likely to notice, which works well for photographs, gradients and images with lots of continuous tone. The trade-off is that repeated editing and re-saving accumulates artefacts, especially around sharp edges and text.

Use JPEG when:

- The image is a photograph or a rendered scene.
- There is no transparency requirement.
- File size matters more than pixel-perfect fidelity.

Avoid JPEG for screenshots of text, line art, logos and anything with hard color boundaries. Those compress badly and show visible ringing.

## PNG: transparency and sharp edges

PNG is lossless. A PNG of a screenshot or logo stays crisp, and the alpha channel supports partial transparency. The cost is size: photographic PNGs are often several times larger than a comparable JPEG.

Use PNG when:

- You need transparency.
- The image contains text, UI, diagrams or flat color.
- You want to avoid generation loss during editing.

Canvas-based compression in a browser does not make PNG smaller in the way a dedicated optimizer does. If a PNG is too heavy and has no transparency, converting to WebP or JPEG is usually the more effective move.

## WebP: a modern default with caveats

WebP supports both lossy and lossless modes and an alpha channel. Browser support is broad in current Chrome, Edge, Firefox and Safari. For many web images it produces a smaller file than JPEG or PNG at comparable quality.

Two caveats matter in practice:

1. **Encoder support varies.** A browser may decode WebP but encode it differently, or not at all. Always check the real MIME type of the exported file rather than trusting the extension you asked for.
2. **Animation is a separate feature.** Converting an animated image to a still format silently drops every frame after the first. The tools on this site reject animated inputs rather than pretend otherwise.

## What conversion actually changes

Converting between these formats re-encodes pixels. That has consequences:

- **Metadata is stripped.** EXIF, GPS coordinates and camera settings do not survive a canvas re-encode. That is often desirable for privacy, but it also removes orientation and color-profile hints.
- **Transparency cannot survive JPEG.** JPEG has no alpha channel, so transparent areas must be flattened onto a chosen background color.
- **Quality settings are not comparable.** A quality value of 0.8 in one encoder is not the same as 0.8 in another. Judge by the preview and the resulting file size.

## A simple decision path

1. Is it a photograph? Start with JPEG or lossy WebP.
2. Does it need transparency or razor-sharp text? Start with PNG or lossless WebP.
3. Is it animated? Keep the original animation; these tools do not process it.
4. Is the file still too large? Resize first, then compress. Reducing dimensions almost always saves more than lowering quality.

Try the [image format converter](/tools/image-converter) to see the actual output type and size, or [compress an image](/tools/image-compressor) before uploading it.
