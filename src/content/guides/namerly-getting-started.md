---
title: 'Namerly getting started: install, preview and rename files safely'
seoTitle: 'Namerly Getting Started Guide'
description: 'Install Namerly from Microsoft Store, learn the real Windows workspace, run a safe first batch rename, and handle conflicts, undo and Pro.'
category: software
relatedTools: []
relatedApps: ['namerly']
reviewed: '2026-12-21'
order: 27
---

Namerly is a Windows desktop application for renaming multiple files in batches. Its main idea is simple: decide on a set of rules, inspect every proposed filename, resolve warnings, and only then apply the rename. This guide walks through the real workflow from installation to your first safe batch and explains where Undo and recovery stop.

## 1. Install Namerly on Windows

Namerly is distributed through Microsoft Store. Open the official [Namerly listing](https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US&utm_source=tinkerfern&utm_medium=website&utm_campaign=namerly_guide_started_intro) or search for **Namerly** in the Microsoft Store app.

1. Check that your PC meets the requirements: Windows 10 version 1809 or later, or Windows 11, 64-bit.
2. Select **Get** or **Install** on the Store listing. Microsoft Store handles installation and future updates.
3. Launch Namerly from the Start menu.

The Free edition is available without an account and includes the complete safe rename workflow. Namerly Pro is an optional one-time lifetime purchase inside the app, completed through Microsoft Store. Namerly itself does not ask you to create a Namerly account or upload files to a cloud service.

## 2. Understand the Namerly interface

The app is organised around four areas in the left sidebar: **Rename**, **History**, **Presets** and **Settings**. The bottom of the sidebar shows your edition and the upgrade entry for Namerly Pro.

The **Rename** workspace has three parts:

- **Toolbar and file table.** Use **Add files**, **Add folder**, drag and drop, or the **Presets** button to load work. The table shows selection checkboxes, **Status**, **Original name** and **New name**. You can search, filter, sort and choose columns.
- **Rename rules panel.** The right side lists your rules in execution order. Use **Add rule** to add a rule, edit its fields, toggle it on or off, drag to reorder it, or remove it. A note at the bottom reminds you: rules are applied in order and disabled rules are skipped.
- **Preview footer.** The footer reports how many files are ready, selected, unchanged, conflicted or invalid. It also shows the live `Free batch X / 200` meter in Free and the **Apply rename** button. The button is disabled when the selected rows contain a conflict or invalid name.

When the workspace is empty, Namerly offers four quick-start rule stacks: **Number files**, **Clean spaces**, **Lowercase names** and **Add prefix**. They are ordinary editable rule stacks, not a separate mode.

![Namerly Rename workspace showing a live preview with 9 files ready and 3 unchanged before applying](/namerly/01-simple-batch-renaming-800.webp)

## 3. Your first batch rename: photo files

Here is a realistic first task. Suppose a folder contains three camera exports:

- `IMG_001.jpg`
- `IMG_002.jpg`
- `IMG_003.jpg`

You want them named:

- `Vacation_001.jpg`
- `Vacation_002.jpg`
- `Vacation_003.jpg`

### Step 1: Add the files

Open **Rename** and click **Add files**. Select the three images in the Windows file picker. You can also drop files onto the window or use **Add folder** to scan all files directly inside one folder. In the Free edition, Add folder does not include subfolders; Pro can include subfolders recursively.

### Step 2: Add a prefix rule

In the **Rename rules** panel, choose **Add rule** and select **Prefix**. Enter `Vacation_` as the prefix text. Leave the scope on the filename stem so the `.jpg` extension is preserved. The preview updates automatically.

The table now shows:

<div class="table-wrap" tabindex="0" role="region" aria-label="Namerly prefix rename preview example">
<table>
<thead>
<tr><th scope="col">Original name</th><th scope="col">New name</th><th scope="col">Status</th></tr>
</thead>
<tbody>
<tr><td><code>IMG_001.jpg</code></td><td><code>Vacation_001.jpg</code></td><td>Ready</td></tr>
<tr><td><code>IMG_002.jpg</code></td><td><code>Vacation_002.jpg</code></td><td>Ready</td></tr>
<tr><td><code>IMG_003.jpg</code></td><td><code>Vacation_003.jpg</code></td><td>Ready</td></tr>
</tbody>
</table>
</div>

The footer should report 3 files ready. No file has been changed yet; this is only a preview.

### Step 3: Review before applying

Read the **New name** column for every row. Check that the extension is still `.jpg`, that the prefix matches your intended naming convention and that no row says **Conflict** or **Invalid**. If the preview looks right, click **Apply rename (3)**.

Namerly executes a validated plan using temporary names, a local operation journal and no-overwrite behaviour. If a file changed after the preview was generated, the plan is rejected rather than forced.

### Step 4: Confirm in File Explorer and History

Check the folder in File Explorer. Then open **History** in Namerly. The completed batch should appear with a **Completed** status, file rows marked `verified` and an **Undo available** badge. File contents are never stored in History.

For a genuinely safe workflow, keep a backup of important files until you have checked the result. Namerly prevents overwrites, but backups protect against every other mistake.

## 4. Common rename scenarios

Namerly uses an ordered stack of rules. The available Free rules cover most everyday cleanup:

- **Prefix and suffix:** add a project, client, event or category label. Suffix rules typically insert text at the end of the name stem, before the extension.
- **Find and replace:** replace literal text with another string, with case-sensitive and replace-all options.
- **Remove text:** remove a substring, the first or last characters, or a character range.
- **Insert text:** insert text at the start, end, before the extension or at an index.
- **Numbering:** add padded counters with a chosen start, step, digits, separator and placement. The **Number files** quick start is a one-click starting point.
- **Change case:** convert names to lowercase, UPPERCASE or Title Case.

Pro adds more advanced workflows:

- **Regex replace** with capture groups, such as turning `IMG_20260412_001.jpg` into `Trip_04-12_001.jpg`. You can build and preview a Pro rule in Free, but applying a batch that uses Pro rules requires Namerly Pro.
- **Metadata templates** that combine original name, extension, created/modified dates, EXIF date taken, camera make/model, image width/height and a counter token.
- **Advanced numbering** with reset per folder, daily reset, date-based sequences and custom counter tokens.
- **Recursive folder inclusion**, include/exclude extension lists, wildcard and regex filters.

For a photo-specific workflow, read [How to rename photo files in bulk](/guides/how-to-rename-photo-files-in-bulk). For numbering examples, see [How to rename files with sequential numbers](/guides/how-to-rename-files-with-sequential-numbers).

## 5. Preview and conflict detection

The preview is the centre of Namerly's safety model. Each row has a status:

- **Ready:** applying will rename the file to the proposed name.
- **Unchanged:** the rules do not change the name; the file is left alone.
- **Conflict:** another file in the batch or an existing file outside the batch would end up with the same destination name, including Windows case-insensitive collisions.
- **Invalid:** the proposed name breaks Windows rules, such as disallowed characters, reserved device names like `CON` or `NUL`, a trailing space or dot, or a path length that exceeds the allowed limit.
- **Skipped:** a rule or filter explicitly excludes the file.

A naming conflict means two files cannot both occupy the same final path. Namerly never resolves that by overwriting one of them. When selected rows include a conflict or invalid name, **Apply rename** is disabled and the footer explains why. You can deselect the problem rows, fix the rule that created the duplicate, or use **Select ready files only**. Pro also offers **Auto-skip conflicts**, which excludes problem rows from the application selection while still refusing to overwrite anything.

Do not ignore warnings just to finish the batch. Read [How to avoid file renaming conflicts](/guides/how-to-avoid-file-renaming-conflicts) for a deeper checklist.

## 6. Undo and recovery — what is guaranteed

Namerly records completed batches and file operations in a local SQLite journal. In **History**, select a batch to see each file's original name, new name and verification status. Use **Undo batch** to restore the batch, or select individual rows and use **Undo selected**. **Export CSV** creates a local report with the rename details.

Undo is checked, not assumed. Before restoring, Namerly verifies that the renamed file still exists at the expected target, that its recorded file identity still matches where available, and that the original name is free. If a file was moved, changed, deleted, or another file now occupies the original name, Namerly blocks that row and reports the reason. A partial undo is possible when some rows remain safe; the app does not hide blocked rows.

If Namerly closes during a batch, the next launch scans the journal for an interrupted operation. Recovery can finalise or roll back a batch only when the observed file state is unambiguous. If both temporary and target files exist or the state cannot be verified, the app recommends manual review rather than deleting uncertain files.

The honest limitation: Undo and recovery are reliable only while the recorded files and names remain in a state Namerly can verify. They cannot reverse external changes to your filesystem.

## 7. Free and Pro

**Namerly Free** is a complete safe workflow, not a trial. It includes the Rename workspace, rules listed above, live preview, conflict detection, transactional rename, undo and local history. Free supports up to **200 ready files per batch**, **5 presets** and keeps the last **10 resolved batches** in local history.

**Namerly Pro** is a **one-time lifetime purchase of US$4.99** through Microsoft Store, not a subscription. It removes the 200-file batch cap and the 10-batch retention cap, and adds regex, metadata templates, advanced numbering, recursive folder inclusion, advanced filters, duplicate analysis, Auto-skip conflicts, unlimited presets with folders/tags/favorites/rule notes and versioned JSON import/export. Microsoft Store displays the localized price and currency for your region and handles payment and license checks.

For a full breakdown, see [Namerly Free vs Pro](/guides/namerly-free-vs-pro).

## 8. Next steps

- Explore the [Namerly product page](/apps/namerly) for features, screenshots and download.
- Compare Namerly with [Bulk Rename Utility, Advanced Renamer and PowerRename](/compare/namerly-vs-other-batch-file-renamers).
- Read the [Namerly privacy policy](/namerly-privacy-policy) to understand local data handling.
- Get the app from the [official Microsoft Store listing](https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US&utm_source=tinkerfern&utm_medium=website&utm_campaign=namerly_guide_started_cta).
