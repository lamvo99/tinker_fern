---
title: 'How to avoid file renaming conflicts in Windows'
seoTitle: 'Avoid File Renaming Conflicts'
description: 'Understand duplicate target names, existing files, invalid Windows names and locked files, and use preview and conflict detection to rename safely.'
category: software
relatedTools: []
relatedApps: ['namerly']
reviewed: '2026-12-21'
order: 31
---

A file renaming conflict happens when two or more files cannot safely reach their proposed names. It might be a duplicate target, an existing file in the way, a name Windows does not allow, or a source file that changed since the preview. Catching these problems before execution is the difference between a quick cleanup and a difficult recovery. This guide explains each conflict type and how to resolve it.

## The common conflict types

### Duplicate target names inside the batch

Two different source files can produce the same new name. For example:

- `report_A.pdf` and `report_B.pdf` both become `2026_report_X.pdf` after a replace rule.
- `IMG_001.jpg` and `img_001.jpg` collide on Windows because filenames are case-insensitive, even when the displayed casing differs.
- Removing a unique part of each name leaves identical stems: `invoice_001` and `invoice_002` both become `invoice`.

A rename is a one-to-one operation. Two files cannot occupy the same destination path in the same directory. A safe renamer detects this before touching disk instead of letting the second operation overwrite the first.

### Existing destination file outside the batch

The proposed name may already be used by a file that is not part of the rename selection. If `meeting_notes.txt` becomes `2026_meeting.txt` and `2026_meeting.txt` already exists, writing to that path would destroy or overwrite data. Namerly treats an occupied target that is not being vacated by the same plan as a conflict.

### Invalid Windows filenames and reserved names

Windows refuses certain characters and names. The main restrictions are:

- Characters `< > : " / \ | ? *` are not allowed in a filename.
- Control characters are not allowed.
- Names cannot end with a space or a dot.
- Reserved device names such as `CON`, `PRN`, `AUX`, `NUL`, `COM1`–`COM9` and `LPT1`–`LPT9` are not valid as file names, including with an extension.
- Names cannot exceed 255 characters in a single filename; full paths can hit Windows path-length limits depending on policy and configuration.

A rule combination can accidentally create one of these names. For example, replacing spaces with nothing can join words into a reserved name, or trimming a suffix can leave a trailing dot.

### Source changed, missing or locked

During execution Namerly re-checks the files against the preview snapshot. If a source file was moved, deleted, modified or replaced by a different file, or if a file is locked or access is denied, the operation cannot proceed safely. Namerly reports the issue rather than forcing the rename.

## Why preview and conflict detection matter

Traditional bulk rename tools often apply rules directly and rely on the file system to reject invalid operations. That can leave a batch half-finished: some files renamed, some not, with no clear map of what happened.

Namerly's preview is an explicit safety layer:

- It computes the proposed filename for every included file without writing anything.
- It marks each row **Ready**, **Unchanged**, **Conflict**, **Invalid** or **Skipped**.
- It detects duplicate targets, Windows case-insensitive collisions and occupied destinations.
- It validates Windows filename restrictions and reserved names.
- It keeps **Apply rename** disabled while selected rows contain a conflict or invalid name.
- It applies only a validated plan, using a durable local journal and no-overwrite behaviour.

A conflict row is not a failure of the app; it is information that lets you fix the rule before applying changes.

## How to resolve conflicts in Namerly

When the footer reports a conflict, inspect the affected rows in the New name column. Then choose a fix:

1. **Add uniqueness.** Add a numbering rule or include a unique token such as `{name}` or `{counter:000}` so colliding files get different names.
2. **Use Select ready files only.** Deselect conflict and invalid rows so only verified Ready rows remain selected. Apply stays disabled until selected rows are clean.
3. **Fix the rule.** A replace rule that deletes too much is a common cause. Make the find text more specific, reduce the scope or turn off the rule.
4. **Handle the existing file separately.** Move, rename or delete the unrelated file outside the batch only if you are sure it is safe, then refresh the preview.
5. **Split the batch.** Rename one folder or camera group first, then handle the other group with its own naming convention.
6. **Use Pro's duplicate target analyzer and Auto-skip conflicts.** They help at scale, but Auto-skip only excludes conflicted rows from the application selection; it never grants overwrite permission.

If you use Advanced Renamer, its official documentation also offers name collision rules (fail, ignore, append number, append pattern and others). Bulk Rename Utility's official pages describe preview and an Undo batch file, but do not clearly document automatic collision handling. Always confirm the behaviour in your chosen tool before relying on it. See the [batch file renamer comparison](/compare/namerly-vs-other-batch-file-renamers) for sources.

## A worked conflict example

Suppose you select these files in Namerly:

- `report_A.pdf`
- `report_B.pdf`
- `report_C.pdf`

You add a Find and replace rule that changes `A` to `X` and `B` to `X`. The preview shows:

<div class="table-wrap" tabindex="0" role="region" aria-label="Namerly conflict preview example">
<table>
<thead>
<tr><th scope="col">Original name</th><th scope="col">New name</th><th scope="col">Status</th></tr>
</thead>
<tbody>
<tr><td><code>report_A.pdf</code></td><td><code>report_X.pdf</code></td><td>Conflict</td></tr>
<tr><td><code>report_B.pdf</code></td><td><code>report_X.pdf</code></td><td>Conflict</td></tr>
<tr><td><code>report_C.pdf</code></td><td><code>report_C.pdf</code></td><td>Unchanged</td></tr>
</tbody>
</table>
</div>

Both `report_A.pdf` and `report_B.pdf` target `report_X.pdf` if the rule is applied, so both are shown as conflicts. Namerly disables Apply while selected rows contain a conflict. Fix the rule so each file gets a distinct name, or deselect the conflicting rows.

## After applying: verify and undo safely

A successful rename can still be checked in **History**:

- Completed batches list each file's original and new names with a verification status.
- **Export CSV** creates a local report.
- **Undo batch** or **Undo selected** restores names only when Namerly can verify that the target still exists, matches the recorded identity where available and that the original name is free.
- If a file was moved, edited or deleted, or another file now uses the old name, undo blocks that row and explains why.
- If an operation was interrupted, Namerly's startup recovery analyses the journal and can finalise or roll back only when the state is unambiguous; ambiguous cases require manual review.

That is the honest boundary: no renamer can guarantee a reverse for every external change to the file system. Preview and transactional execution reduce the chance of a problem; a backup remains the strongest safeguard for irreplaceable files.

## A short pre-flight checklist

- Back up important folders before a large batch.
- Read every status in the preview, not just the first row.
- Confirm that the New name column contains no duplicates.
- Check for trailing spaces or dots and reserved Windows names.
- Review the rule order: disabled rules are skipped, enabled rules run top to bottom.
- Remember that Free batches can apply up to 200 ready files; Pro removes the cap.
- Verify a sample of renamed files in File Explorer after applying.

Namerly is available from [Microsoft Store](https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US&utm_source=tinkerfern&utm_medium=website&utm_campaign=namerly_guide_conflicts). The Free edition includes preview, conflict detection, transactional rename and basic undo; Pro is a one-time US$4.99 lifetime purchase. Read [Namerly getting started](/guides/namerly-getting-started) or explore the [Namerly product page](/apps/namerly).
