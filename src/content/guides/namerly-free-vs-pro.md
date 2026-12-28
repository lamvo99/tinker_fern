---
title: 'Namerly Free vs Pro: which edition do you need?'
seoTitle: 'Namerly Free vs Pro Compared'
description: 'Compare Namerly Free and Pro: batch limits, presets, history, regex, metadata, recursive folders and the US$4.99 one-time lifetime price.'
category: software
relatedTools: []
relatedApps: ['namerly']
reviewed: '2026-12-21'
order: 32
---

Namerly's Free edition is a complete safe batch-renaming workflow, not a time-limited demo. Namerly Pro adds capacity and advanced tools for people who rename large numbers of files regularly. This page explains the real differences so you can decide which edition fits your work.

## The short answer

- **Choose Free** if you rename up to 200 files per batch, use everyday rules such as prefix, replace, numbering and case conversion, and want preview, conflict detection, undo and a small preset library without paying.
- **Choose Pro** if you regularly rename more than 200 files in one batch, need regex replacement or metadata tokens such as EXIF date and camera model, want recursive folders, advanced filters, reusable preset folders or duplicate analysis.
- **Price:** Namerly Pro is a **one-time lifetime purchase of US$4.99** through Microsoft Store. It is not a subscription. Microsoft Store shows the localized price and currency for your region and handles payment and licence checks.

## Free vs Pro comparison

<div class="table-wrap" tabindex="0" role="region" aria-label="Namerly Free versus Pro feature comparison">
<table>
<thead>
<tr><th scope="col">Capability</th><th scope="col">Free</th><th scope="col">Pro</th></tr>
</thead>
<tbody>
<tr><td>Batch size</td><td>Up to 200 ready files per batch</td><td>No 200-file cap; practical limit depends on computer resources</td></tr>
<tr><td>Live preview before applying</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Conflict and invalid-name detection</td><td>Yes, blocks Apply while selected rows conflict</td><td>Yes</td></tr>
<tr><td>Transactional rename without overwriting existing files</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Undo and local history</td><td>Yes; keeps the last 10 resolved batches</td><td>Yes; removes the 10-batch retention cap</td></tr>
<tr><td>Export rename report as CSV</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Rules</td><td>Prefix, suffix, literal find and replace, remove, insert, numbering, case conversion</td><td>Everything in Free plus regex replace and metadata templates</td></tr>
<tr><td>Sequential numbering</td><td>Start, step, digits, separator, placement, selected-only</td><td>Adds reset per folder, daily reset, date-based sequences and custom counter token</td></tr>
<tr><td>Folder inclusion</td><td>Add files or one folder without subfolders</td><td>Adds recursive folder inclusion</td></tr>
<tr><td>Filters</td><td>Search, extension equals, selected-only</td><td>Adds include/exclude extension lists, wildcard and regex filters</td></tr>
<tr><td>Duplicate target analyzer</td><td>No</td><td>Yes</td></tr>
<tr><td>Auto-skip conflicts</td><td>No</td><td>Yes; excludes conflict rows and still never overwrites</td></tr>
<tr><td>Presets</td><td>Up to 5 simple presets</td><td>Unlimited presets with folders, tags, favorites, rule notes and versioned JSON import/export</td></tr>
<tr><td>Pro rule preview</td><td>You can build and preview regex/metadata rules; applying a batch that uses them requires Pro</td><td>Preview and apply</td></tr>
</tbody>
</table>
</div>

## What stays in the Free edition

The features that make Namerly trustworthy are not paywalled:

- Add files, drag and drop, or scan one folder.
- Build ordered rules with prefix, suffix, literal replace, remove, insert, numbering and case conversion.
- See original and proposed filenames side by side with statuses.
- Detect duplicate targets, existing destination files, invalid Windows characters, reserved names, trailing dots or spaces and path-length issues.
- Apply only a validated plan with temporary staging, a local operation journal and no overwrite.
- Open History after a restart, export a CSV report and undo a completed batch when the files still match the recorded state.
- Use recovery after an interrupted operation when the file state is clear enough to finalize or roll back safely.

Free allows up to 200 ready files in one batch, keeps the last 10 resolved batches in history and stores 5 presets. If you select more than 200 ready files, the app shows your count and disables Apply with an explanation; it never silently renames only the first 200.

## What Pro adds

### No 200-file batch cap

Pro removes the Free batch limit. Very large batches still depend on available memory, storage and filesystem behaviour, and can take longer to process. The app checks free capacity and shows performance warnings for very large jobs.

### Regex and metadata templates

Pro includes **Regex replace** with capture groups, useful for patterned names such as camera exports or invoice numbers. It also unlocks **Metadata templates** using tokens including:

- `{name}` and `{ext}`
- `{created:yyyy-MM-dd}` and `{modified:yyyy-MM-dd}`
- `{exif.dateTaken:yyyy-MM-dd_HH-mm-ss}`
- `{exif.cameraMake}` and `{exif.cameraModel}`
- `{image.width}`, `{image.height}` and `{counter:000}`

Missing metadata follows the policy you choose: visible fallback, preserve the token, or skip the file. Free can preview regex or metadata rules so you can evaluate them before upgrading, but applying a batch that uses Pro rules requires Pro.

### Recursive folders, advanced numbering and filters

Pro can include files from subfolders recursively while each file stays in its own directory. Namerly still renames files only; it does not rename folders or move files between folders.

Advanced numbering adds reset per folder, daily reset, date-based sequences and a custom counter token. Advanced filters add include/exclude extension lists, wildcards and regular expressions. Free covers basic search, extension equals and selected-only filtering.

### Duplicate analysis and Auto-skip conflicts

The Pro duplicate target analyzer shows groups of files that compete for the same destination. **Auto-skip conflicts** lets you exclude conflict or invalid rows from the application selection, leaving only Ready files. Neither option can overwrite an existing file; Auto-skip is a convenience, not a licence to bypass safety checks.

### Unlimited presets and versioned workflows

Free stores up to 5 presets. Pro removes the limit and adds preset folders, tags, favorites, rule notes and versioned JSON import/export so a team or individual can keep a library of repeatable workflows. Exported presets are validated on import; unsupported schema versions or unknown rules are rejected with an explanation rather than silently dropped.

## When Free is enough

- You rename batches of a few dozen or a few hundred files.
- You use simple prefixes, suffixes, literal replacement, numbering and case changes.
- You work in one folder at a time.
- You do not need regex or metadata tokens.
- You want to check whether preview, conflict detection and undo fit your workflow.

## When Pro is worth it

- You process camera exports, scans or client folders larger than 200 files.
- You repeatedly use regex patterns or metadata such as EXIF date, camera model and dimensions.
- You want to include subfolders recursively.
- You want saved preset libraries with folders, tags, favorites, notes and import/export.
- You want duplicate target analysis and Auto-skip for large batches.

If your work is occasional, start with Free. You can upgrade inside the app when a real batch hits a Pro boundary; Namerly does not add pressure screens or subscriptions.

## Buying and licensing

Namerly Pro is purchased through Microsoft Store from inside the app. The Store shows the localized price and currency before confirming; the US$4.99 figure is the owner-listed USD price and local taxes may apply. Microsoft Store handles payment details; Namerly does not receive your card or billing information. Licence checks use Microsoft Store APIs, and the app has no Namerly account system and no cloud upload for file processing.

**Not a subscription:** you pay once for Namerly Pro lifetime access; there is no recurring charge. See the [Namerly privacy policy](/namerly-privacy-policy) for how purchase and local data are handled.

## Try it and compare for yourself

1. Open the [official Namerly listing](https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US&utm_source=tinkerfern&utm_medium=website&utm_campaign=namerly_guide_free_pro) or search for Namerly in Microsoft Store.
2. Install Free and try a small batch on copies of your files.
3. Check the [getting started guide](/guides/namerly-getting-started) if you want a walkthrough of the workspace.
4. Read the [Namerly product page](/apps/namerly) for screenshots, core features and FAQs, or compare Namerly with [Bulk Rename Utility, Advanced Renamer and PowerRename](/compare/namerly-vs-other-batch-file-renamers).
