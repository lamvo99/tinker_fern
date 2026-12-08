---
title: 'Remove EXIF and GPS data from iPhone and Android photos'
seoTitle: 'Remove EXIF on iPhone and Android'
description: 'What iPhone and Android photos record, when location data travels with a share, and how to strip metadata before posting or sending a picture.'
category: images
relatedTools: ['exif-remover', 'image-compressor', 'image-converter']
reviewed: '2026-12-09'
order: 25
---

A photo can carry more than pixels. EXIF metadata may include the camera model, lens, exposure, the date and time, an orientation flag and—if location access was enabled—GPS coordinates. That last field is the one people usually want gone before posting a picture of their home, a workplace or a child.

## What phones record

- **Camera and lens:** make, model, focal length, aperture and ISO.
- **Time:** capture time, sometimes with a time zone offset.
- **Orientation:** how the image should be rotated for display.
- **GPS:** latitude, longitude, altitude and sometimes direction, when location permission is on.
- **Software and edits:** the app that wrote the file and some editing history.

On iPhone, the Camera app uses Location Services when it is enabled for Camera in Settings → Privacy & Security → Location Services. Turning that off stops new photos from receiving GPS coordinates; it does not remove coordinates from photos you already took.

Android camera apps differ by manufacturer. Many save location when the camera has permission, and some add it only in certain modes. The reliable check is to inspect a photo's metadata rather than assume from the brand.

## When metadata travels with a file

Metadata is part of the file, so it travels whenever the original file is sent:

- Email attachments usually keep the original bytes.
- Cloud drive links and direct file transfers usually keep them.
- Messaging apps and social networks often re-encode images and may strip some metadata, but this is not a guarantee and varies by app and platform.

Because the behaviour is inconsistent, treat "I posted it in an app" as unreliable. Remove the metadata yourself when it matters.

## Ways to remove it

1. **Re-encode the image.** Opening a photo in an editor and exporting a new JPEG usually writes a fresh file without the original EXIF. This also applies the correct orientation, so the picture still looks right.
2. **Use a metadata remover.** A dedicated tool can strip GPS and camera fields while keeping the pixels and dimensions. This is the most predictable option when you need the original resolution.
3. **Take a screenshot.** A screenshot creates a new image without the camera's GPS block, but it also changes resolution and may crop the frame. It is a last resort, not a clean workflow.

Removing metadata is not the same as deleting the photo from a service. If a copy was already uploaded, remove it there as well.

## What you lose when you strip metadata

- **Orientation.** Some tools remove the flag without rotating the pixels, so a portrait photo can appear sideways. Choose a tool that applies orientation before dropping the tag.
- **Colour profile.** A non-standard profile may be dropped; most phones use sRGB, so this rarely matters.
- **Copyright and credit fields.** If you rely on embedded credit, keep a copy of the original.
- **Date taken.** Some archives sort by EXIF date. Keep the original if that history matters.

## Check the result

After removing metadata, inspect the file again. A viewer should show no GPS coordinates and no camera serial number. Confirm the dimensions and orientation are unchanged, then compare a detail crop with the original to make sure the image was not recompressed unnecessarily.

The [EXIF metadata viewer and remover](/tools/exif-remover) reads the fields locally, shows what will be removed and writes a clean copy without uploading the photo. If you also need a smaller file, compress after stripping metadata so the removed fields are not reintroduced.
