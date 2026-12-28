---
title: 'How to rename photo files in bulk without losing track of shoots'
seoTitle: 'Rename Photo Files in Bulk Safely'
description: 'Organise camera exports with Namerly metadata templates using EXIF date, camera model and dimensions, with preview, conflicts and local processing.'
category: software
relatedTools: ['exif-remover']
relatedApps: ['namerly']
reviewed: '2026-12-21'
order: 30
---

A camera or phone exports names like `DSC_0182.jpg`, `IMG_20260412_001.jpg` or `PXL_20260412_083015123.jpg`. Those names sort by camera counter, not by the event you photographed, and duplicate counters across cards or devices make it hard to find a shoot later. Renaming photos in bulk solves that, provided you preserve order, avoid collisions and keep the original files safe.

This guide shows a local workflow using Namerly's metadata templates and preview. Namerly does not upload photos and does not rewrite their EXIF data; it only changes filenames.

## 1. Prepare a folder per shoot

Copy or move the photos you want to rename into one folder per event, or keep the existing folder structure and use a tool that can include subfolders. In Namerly Free, **Add folder** scans files directly inside one selected folder. In Namerly Pro, recursive folder inclusion can include subfolders while each file remains in its original directory.

Before renaming, check the shoot for:

- Bursts or duplicate frames that may need a suffix or counter to stay distinct.
- Edited copies or exported JPEGs mixed with raw files.
- Files with missing or unusual EXIF metadata.
- Photos from more than one camera or phone in the same folder.

Keep a backup of the original card or folder until you have checked the renamed results and decided you no longer need the original names.

## 2. Choose a naming pattern

A useful photo name usually combines a project or event label with a date and a sequence. Examples:

<div class="table-wrap" tabindex="0" role="region" aria-label="Photo naming pattern examples">
<table>
<thead>
<tr><th scope="col">Goal</th><th scope="col">Example pattern</th></tr>
</thead>
<tbody>
<tr><td>Event archive</td><td><code>Trip_2026-04-12_001.jpg</code></td></tr>
<tr><td>Camera-based archive</td><td><code>Wedding_CanonEOSR5_0001.jpg</code></td></tr>
<tr><td>Quick client delivery</td><td><code>ClientName_001.jpg</code></td></tr>
<tr><td>Date-first sortable set</td><td><code>2026-04-12_Trip_001.jpg</code></td></tr>
</tbody>
</table>
</div>

Keep the extension in place and use zero-padded counters. Decide whether the date should come from when the photo was taken, the file's modified date or a date you type into the name. Metadata dates can be useful, but only when the camera recorded them correctly; many edited or exported files lose or alter metadata.

## 3. Build the rename stack in Namerly

Namerly is a Windows desktop application available from [Microsoft Store](https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US&utm_source=tinkerfern&utm_medium=website&utm_campaign=namerly_guide_photo_intro). Free includes the safe preview/apply workflow and basic rules. Pro adds metadata templates, regex, advanced numbering, recursive folders and larger batches.

To use metadata tokens:

1. Open the **Rename** workspace, click **Add files** or **Add folder**, and select the shoot. Drag and drop also works.
2. Add a **Metadata template** rule from the Rename rules panel. This is a Pro rule: you can preview it in Free, but applying a batch that uses it requires Namerly Pro.
3. Enter a template that includes the tokens you need. For example: `Trip_{exif.dateTaken:yyyy-MM-dd}_{counter:000}`.
4. Set the missing-metadata policy: use a visible fallback, preserve the token, or skip files whose metadata is unavailable. Do not rely on silent blanks.
5. Preview the results and check that every file has a unique proposed name.
6. Apply the rename, then verify the folder and review History.

Namerly's supported metadata tokens are:

- `{name}` — original filename stem.
- `{ext}` — original extension without the dot.
- `{created:yyyy-MM-dd}` — creation date formatted with a date pattern.
- `{modified:yyyy-MM-dd}` — modified date formatted with a date pattern.
- `{exif.dateTaken:yyyy-MM-dd_HH-mm-ss}` — EXIF date taken when available.
- `{exif.cameraMake}` and `{exif.cameraModel}` — camera make and model from EXIF.
- `{image.width}` and `{image.height}` — image dimensions in pixels.
- `{counter:000}` — a padded sequence number; zeros define the minimum digits.

For image metadata, Namerly reads supported local files up to the first 8 MiB to extract EXIF and dimensions. JPEG/TIFF EXIF is supported, along with common dimension metadata for formats such as JPEG, PNG, GIF, BMP, WebP and TIFF. Unsupported or missing metadata does not crash the app; it follows your chosen fallback policy and shows a warning during preview. Always inspect the preview rather than assuming every file contains a camera model or capture date.

## 4. Handle photos from multiple cameras

If a folder contains files from two cameras, one metadata template may produce different camera names in the same sequence. That is useful for filtering, but check for collisions if a rule removes the original name. Two files from different cameras can still collide if the date and counter combination matches.

Use one of these safeguards:

- Include `{name}` in the template, for example `Trip_{exif.dateTaken:yyyy-MM-dd}_{name}`, so existing unique stems remain.
- Add a Numbering rule after the metadata rule with enough digits and prefix/insert placement.
- Split the batch by camera or folder, then rename each group separately.
- Enable Pro's **Auto-skip conflicts** to exclude conflicted rows, but still review why they conflicted; it never overwrites.

Namerly's preview marks duplicate targets as **Conflict** and disables Apply while selected rows contain conflicts or invalid names. For a deeper explanation, read [How to avoid file renaming conflicts](/guides/how-to-avoid-file-renaming-conflicts).

## 5. Add numbering without losing the date

Metadata templates alone do not always create a unique sequence. A common setup is:

1. A Metadata template rule that builds the date and camera label.
2. A Numbering rule with start `1`, step `1`, digits `3` or `4`, separator `_`, and placement before the extension or at a token.

If you need numbers to restart inside each folder, Pro's reset-per-folder option groups counters by the file's parent directory. For date-based numbering, Pro can also derive a date prefix from each file's modified date. Check the preview carefully when mixing metadata and numbering rules, because rule order changes the result.

## 6. Privacy: photos and metadata stay local

Namerly is designed around local processing. The app has no account system, no cloud upload for file processing and no analytics or advertising SDK. Photo names, paths and metadata used for preview are processed on your PC. Microsoft Store APIs are used for Pro product, purchase and licence checks, not for photo processing.

Two practical points:

- Renaming a file does not remove EXIF or GPS metadata from the image. If you plan to share a photo publicly and want to strip location or camera metadata, export a copy without metadata first. TinkerFern's browser-based [EXIF metadata remover](/tools/exif-remover) can remove metadata locally from supported images before you rename or share them.
- Namerly's local history stores names and paths needed for undo and reports; it does not store file contents. Read the [Namerly privacy policy](/namerly-privacy-policy) for the complete description.

## 7. Verify, keep backups, and undo if needed

After applying the rename:

- Open a few files to confirm they still open normally. Renaming does not alter content.
- Check that the filenames sort in the intended order in File Explorer.
- Confirm that no files disappeared or ended up with duplicate-looking names.
- Keep the original card or backup until you are satisfied.

If something is wrong and the photos have not been moved or edited since the batch, open **History**, select the batch and choose **Undo batch** or **Undo selected**. Namerly verifies the current target exists, matches the recorded file identity where available and that the original name is free before restoring. If a photo was moved, deleted or edited, that row is blocked and reported. For interrupted operations, Namerly's startup recovery only finalises or rolls back when the observed state is unambiguous.

## 8. Free vs Pro for photo workflows

Photo renaming is one of the clearest reasons to consider Pro:

<div class="table-wrap" tabindex="0" role="region" aria-label="Namerly Free and Pro photo workflow comparison">
<table>
<thead>
<tr><th scope="col">Need</th><th scope="col">Free</th><th scope="col">Pro</th></tr>
</thead>
<tbody>
<tr><td>Basic prefix, suffix, replace, numbering and case rules</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Live preview, conflict detection, transactional rename and undo</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Batch limit</td><td>Up to 200 ready files</td><td>No 200-file cap</td></tr>
<tr><td>Metadata templates (EXIF date, camera, dimensions)</td><td>Preview only; apply requires Pro</td><td>Yes</td></tr>
<tr><td>Recursive folders</td><td>No (single folder only)</td><td>Yes</td></tr>
<tr><td>Advanced numbering and filters</td><td>Basic</td><td>Per-folder/day/date numbering, include/exclude, wildcard and regex filters</td></tr>
<tr><td>Presets</td><td>Up to 5</td><td>Unlimited with folders, tags, favorites and JSON import/export</td></tr>
</tbody>
</table>
</div>

Namerly Pro is a **one-time US$4.99 lifetime purchase** through Microsoft Store, not a subscription. Prices and taxes are localized by Microsoft Store. For a complete table, see [Namerly Free vs Pro](/guides/namerly-free-vs-pro).

Ready to try it? Get the app from the [official Microsoft Store listing](https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US&utm_source=tinkerfern&utm_medium=website&utm_campaign=namerly_guide_photo_cta), read the [Namerly getting started guide](/guides/namerly-getting-started), or explore the [Namerly product page](/apps/namerly) for screenshots and features.
