---
title: 'How to rename files with sequential numbers in Windows'
seoTitle: 'Rename Files With Sequential Numbers'
description: 'Learn zero-padded file numbering with start, step, placement and per-folder resets, plus practical Namerly examples for photos and documents.'
category: software
relatedTools: []
relatedApps: ['namerly']
reviewed: '2026-12-21'
order: 29
---

Sequential numbering gives a set of files a predictable order: `Trip_001.jpg`, `Trip_002.jpg`, `Trip_003.jpg`, or `invoice_2026-0001.pdf`. The details — padding, start value, step, extension placement and whether the counter resets per folder — decide whether the names sort correctly and stay useful later. This guide covers the principles and shows how to do it in Namerly.

## Why zero-padded numbers matter

File Explorer and most file lists sort names alphabetically, not numerically. Without padding, a plain counter produces names like `file_1.txt`, `file_10.txt`, `file_2.txt`. With three digits, the same set becomes `file_001.txt`, `file_002.txt` … `file_010.txt`, which sorts in the expected order everywhere.

Choose enough digits for the largest expected batch. Three digits covers 001–999; four digits is better for archives that may exceed 999 items. In Namerly, the Numbering rule accepts 1 to 12 digits. A digit count of 3 produces `001`.

## Numbering options in Namerly

The **Numbering** rule lets you configure:

- **Start:** the first number, default 1.
- **Step:** the increment between files, default 1.
- **Digits:** zero-padding width from 1 to 12.
- **Separator:** text placed between the number and the surrounding name where applicable, such as `_` or `-`.
- **Placement:** before the name, after the extension, before the extension, or replacing a `{counter}` token in the name.
- **Selected-only:** assign numbers only to selected files instead of every file in the workspace.

Free includes these core numbering options. Pro adds **reset per folder**, **daily reset**, **date-based sequences** and a custom counter token. For a date-based sequence, Namerly uses the file's modified date as a date prefix in the chosen format plus the counter; reset-per-folder and daily reset group counters by the file's parent folder or modified day.

## Example 1: number holiday photos

Suppose you have three unnumbered exports:

- `beach.jpg`
- `sunset.jpg`
- `market.jpg`

You want `Trip_001_beach.jpg`, `Trip_002_sunset.jpg` and `Trip_003_market.jpg`.

1. Open Namerly's **Rename** workspace and add the three photos.
2. Add a **Numbering** rule with start `1`, step `1`, digits `3`, separator `_` and placement **Prefix**.
3. Add a **Prefix** rule after it with the text `Trip_`.

Rules run from top to bottom, so numbering first gives `001_beach.jpg`, then the prefix rule produces `Trip_001_beach.jpg`. Review the preview:

<div class="table-wrap" tabindex="0" role="region" aria-label="Namerly numbering preview example">
<table>
<thead>
<tr><th scope="col">Original name</th><th scope="col">New name</th></tr>
</thead>
<tbody>
<tr><td><code>beach.jpg</code></td><td><code>Trip_001_beach.jpg</code></td></tr>
<tr><td><code>sunset.jpg</code></td><td><code>Trip_002_sunset.jpg</code></td></tr>
<tr><td><code>market.jpg</code></td><td><code>Trip_003_market.jpg</code></td></tr>
</tbody>
</table>
</div>

Check the New name column, then click **Apply rename**. If you only need numbers added to the existing names, the **Number files** quick start adds a padded sequence before the extension and lets you adjust the digits, start and step afterwards.

## Example 2: number invoices in separate folders

If invoices for different clients live in separate folders and each folder should start at `001`, Free numbering would continue across the whole batch. In Namerly Pro, enable **Reset per folder** on the Numbering rule. Each folder then gets its own counter group while every file stays in its original directory.

Namerly does not move files between folders. It only changes their names in place.

## Example 3: preserve a clean sort order

Numbering follows the workspace's current visible order, with stable insertion order as a tie-breaker. If the files need to be numbered by name, date or folder, sort the table before you apply the batch. Sorting the workspace changes the order in which counters are assigned; check the preview again after sorting because the New name column updates.

If only a subset should receive numbers, select those rows and enable **Selected-only** on the Numbering rule. That prevents counters from being consumed by unrelated files in the same workspace.

## Example 4: date-based numbering (Pro)

For recurring exports, a date prefix makes batches easier to scan. Pro's Numbering rule can combine a date-based prefix with a counter. For example, files modified on 2026-04-12 can receive names beginning with a formatted date such as `20260412` followed by a separator and a three-digit counter. Set the date format and separator deliberately, then preview across files from several days to confirm the reset behaviour.

Date-based numbering reads the file's modified date locally. If a file's timestamp is wrong, the date prefix will reflect that; check file metadata before applying an important archive.

## Common mistakes to avoid

1. **Too few digits.** Check what happens at item 10, 100 or 1,000 before you need it.
2. **Renumbering already numbered files.** If names already contain numbers, a replacement or regex rule may be needed first; otherwise you can end up with stacked counters like `file_001_001.txt`.
3. **Ignoring extension scope.** Namerly keeps the extension separate by default. Review the New name column to confirm the number goes before `.jpg` or `.pdf`, not after it.
4. **Duplicate destinations.** If two files would end up with identical names, Namerly marks them **Conflict** and blocks Apply. Add a unique component such as an original name or counter, or deselect the conflict rows.
5. **Forgetting to sort.** Numbering follows visible order; a different sort changes the assignment.
6. **Assuming undo is unconditional.** Namerly can undo completed batches when the recorded files still match their expected state, but external moves, edits or new files occupying the original names can block a safe undo.

## Do it safely with Namerly

Namerly Free includes the Numbering rule with start, step, digits, separator, placement and selected-only options, plus live preview, conflict detection, transactional rename, history and undo. Free supports up to 200 ready files per batch. Pro removes that cap and adds per-folder reset, daily reset, date-based numbering and custom counter tokens as part of its US$4.99 one-time lifetime purchase.

1. Install Namerly from [Microsoft Store](https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US&utm_source=tinkerfern&utm_medium=website&utm_campaign=namerly_guide_sequential).
2. Add files or a folder, then configure your numbering rule.
3. Read the New name column and statuses in the preview.
4. Resolve any conflicts, apply the batch, and verify a few files.
5. Use **History** if you need to undo the batch.

For the full walkthrough, read [Namerly getting started](/guides/namerly-getting-started). For plan differences, see [Namerly Free vs Pro](/guides/namerly-free-vs-pro), or visit the [Namerly product page](/apps/namerly).
