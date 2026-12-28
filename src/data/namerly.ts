/**
 * Verified Namerly product content for the TinkerFern website.
 *
 * Product facts were checked against the Namerly source/documentation and the
 * official Microsoft Store listing on 2026-12-21. Prices outside the US are
 * localized by Microsoft Store; keep this page free of invented ratings,
 * testimonials, awards or download statistics.
 */

export const NAMERLY_STORE_URL = 'https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US';
export const NAMERLY_STORE_URL_VI = 'https://apps.microsoft.com/detail/9p6cdd45psmd?hl=vi-VN&gl=VN';
export const NAMERLY_PRIVACY_PATH = '/namerly-privacy-policy';
export const NAMERLY_PRODUCT_PATH = '/apps/namerly';
export const NAMERLY_GETTING_STARTED_PATH = '/guides/namerly-getting-started';
export const NAMERLY_COMPARE_PATH = '/compare/namerly-vs-other-batch-file-renamers';

export interface NamerlyScreenshot {
  id: string;
  basePath: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
}

export const NAMERLY_SCREENSHOTS: NamerlyScreenshot[] = [
  {
    id: '01-simple-batch-renaming',
    basePath: '/namerly/01-simple-batch-renaming',
    width: 1600,
    height: 900,
    alt: 'Namerly Rename workspace showing 12 files, a Replace rule, and a live preview with 9 files ready and 3 unchanged.',
    title: 'Live rename preview',
    caption:
      'The Rename workspace shows original names beside proposed names before anything is applied. This example uses the Free Clean spaces quick start: 9 files are ready and 3 are unchanged.',
  },
  {
    id: '02-preview-before-rename',
    basePath: '/namerly/02-preview-before-rename',
    width: 1600,
    height: 900,
    alt: 'Namerly conflict preview showing two PDF files marked Conflict because both would be renamed to the same target name.',
    title: 'Conflict detection before apply',
    caption:
      'Two files that would receive the same destination name are marked Conflict. The Apply rename button is disabled while selected rows contain a conflict or invalid name.',
  },
  {
    id: '04-undo-and-recovery',
    basePath: '/namerly/04-undo-and-recovery',
    width: 1600,
    height: 900,
    alt: 'Namerly History screen showing a completed six-file rename batch with Undo available, per-file verified rows and an Export CSV action.',
    title: 'History and verified undo',
    caption:
      'History records completed batches locally, shows per-file verification, and offers Undo batch when the files still match the recorded state. File contents are never stored.',
  },
  {
    id: '03-powerful-renaming-rules',
    basePath: '/namerly/03-powerful-renaming-rules',
    width: 1600,
    height: 900,
    alt: 'Namerly Rename workspace with a Regex replace rule using capture groups to turn IMG photo names into Trip date names, with Pro upgrade message.',
    title: 'Regex replace with capture groups',
    caption:
      'A Pro Regex replace rule previews capture-group replacements such as IMG_20260412_001.jpg → Trip_04-12_001.jpg. Preview stays free; applying a batch that uses Pro rules requires Namerly Pro.',
  },
];

export const NAMERLY_AUDIENCES = [
  'Photographers and video editors sorting camera exports and shoots',
  'Office teams normalising invoices, reports and downloaded documents',
  'Students and researchers organising large sets of reference files',
  'Small businesses handling recurring scans, receipts and client files',
  'Developers and power users cleaning project assets in bulk',
];

export const NAMERLY_FEATURE_GROUPS = [
  {
    title: 'Local history and verified undo',
    badge: 'Free & Pro',
    description:
      'Every completed batch is recorded in local SQLite history with per-file verification, so you can see what changed and restore names when the files still match.',
    points: [
      'Undo a whole batch or selected verified rows',
      'Each row records and verifies the expected target before a restore runs',
      'Export a rename report as CSV',
      'Free keeps the last 10 resolved batches; Pro removes that retention cap',
    ],
  },
  {
    title: 'Transactional rename and interrupted-batch recovery',
    badge: 'Free & Pro',
    description:
      'A validated plan is applied with a two-phase temporary-name workflow and a durable local journal. If a batch is interrupted, startup recovery inspects the recorded state before recommending finalise or rollback.',
    points: [
      'Plan fingerprint and source checks before execution',
      'Rollback handling when a rename fails partway through',
      'Ambiguous recovery states stay for manual review instead of risking files',
      'Namerly never auto-overwrites an existing file',
    ],
  },
  {
    title: 'Preview-first rule stacks',
    badge: 'Free & Pro',
    description:
      'Build an ordered list of rename rules and see every proposed filename before touching a file. Rules run top to bottom; disabled rules are skipped.',
    points: [
      'Prefix, suffix, literal find and replace, remove, insert, numbering and case conversion',
      'Stem or full-filename scope with extension-preserving defaults',
      'Unchanged files are detected separately from ready rows',
    ],
  },
  {
    title: 'Conflict detection and validation',
    badge: 'Free & Pro',
    description:
      'The planner checks Windows naming rules and destination collisions in the preview so a bad batch does not reach disk.',
    points: [
      'Duplicate targets, including case-insensitive Windows collisions',
      'Existing files outside the batch and invalid or reserved Windows names',
      'Applying is blocked while selected rows have a conflict or invalid name',
    ],
  },
  {
    title: 'Advanced rules: regex and metadata naming',
    badge: 'Pro',
    description:
      'When simple rules are not enough, use regular expressions with capture groups or structured metadata templates. Preview remains available in Free.',
    points: [
      'Regex replace with capture-group replacements',
      'Tokens for original name, extension, created and modified dates, EXIF date taken, camera make/model and image dimensions',
      'Explicit missing-metadata policy: fallback text, preserve token or skip the file',
    ],
  },
  {
    title: 'Scale, folders and reusable workflows',
    badge: 'Pro',
    description:
      'Pro is aimed at larger or repeated jobs: bigger batches, recursive folder inclusion, advanced filters and reusable presets.',
    points: [
      'No 200-file Free batch cap (practical limits depend on device resources)',
      'Recursive folder inclusion while every file stays in its own directory',
      'Unlimited presets with folders, tags, favorites, rule notes and versioned JSON import/export',
    ],
  },
];

export const NAMERLY_WORKFLOW_STEPS = [
  {
    title: 'Add files or a folder',
    description:
      'Use Add files, drag and drop, or Add folder. Free includes one folder without subfolders; Pro can include subfolders recursively.',
  },
  {
    title: 'Configure rename rules',
    description:
      'Add rules in the right-hand Rename rules panel, choose how each rule applies, and drag rules into the order you want. You can also start from a quick-start rule stack.',
  },
  {
    title: 'Review the live preview',
    description:
      'Every row shows its original name, proposed new name and status: Ready, Unchanged, Conflict, Invalid or Skipped. Nothing is written during preview.',
  },
  {
    title: 'Resolve conflicts and warnings',
    description:
      'Fix duplicate targets or invalid Windows names, deselect conflicted rows, or use Select ready files only. Pro can enable Auto-skip conflicts, which excludes problem rows and still never overwrites.',
  },
  {
    title: 'Apply the rename',
    description:
      'Apply rename runs the validated plan with temporary staging and a local journal. If a file changed or the plan is stale, the operation stops safely instead of forcing a rename.',
  },
  {
    title: 'Review History and Undo',
    description:
      'Completed batches appear in History with per-file status and Export CSV. Undo batch restores names when the recorded files can still be verified safely.',
  },
];

export const NAMERLY_SAFETY_POINTS = [
  {
    title: 'Local file processing',
    description:
      'Files are read and renamed on the Windows device. Namerly has no publisher-operated backend, no cloud upload for renaming, no account system and no analytics or advertising SDK.',
  },
  {
    title: 'No silent overwrite',
    description:
      'Destination collisions are detected before execution. The app rejects invalid names and existing targets rather than replacing them; Auto-skip only excludes rows and never grants overwrite permission.',
  },
  {
    title: 'Durable local journal',
    description:
      'The transactional executor writes batch and operation state to local SQLite before filesystem mutations, which supports rollback, history and startup recovery after an interrupted operation.',
  },
  {
    title: 'Undo with honest limits',
    description:
      'Undo checks that each target still exists, matches the recorded file identity where available and that the original name is available. If a file was moved, changed, deleted or its old name is occupied, Namerly blocks that restore and reports why instead of guessing.',
  },
  {
    title: 'Recovery is not magic',
    description:
      'For an interrupted batch, the recovery scan can recommend finalising or rolling back only when the file state is unambiguous. Ambiguous states are left for manual review; the app does not delete uncertain files automatically.',
  },
  {
    title: 'Files only, by design',
    description:
      'Namerly renames files; it does not rename folders, move files between directories or edit file contents. Metadata tokens read supported image metadata locally and do not write EXIF changes back to the file.',
  },
];

export interface NamerlyComparisonRow {
  feature: string;
  free: string;
  pro: string;
}

export const NAMERLY_FREE_PRO_ROWS: NamerlyComparisonRow[] = [
  {
    feature: 'Files per batch',
    free: 'Up to 200 ready files',
    pro: 'No 200-file cap; practical limit depends on device resources',
  },
  {
    feature: 'Preview, conflict detection and invalid-name validation',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Transactional rename without overwriting existing files',
    free: 'Included',
    pro: 'Included',
  },
  {
    feature: 'Undo, local history and CSV report export',
    free: 'Included; keeps the last 10 resolved batches',
    pro: 'Included; removes the 10-batch retention cap',
  },
  {
    feature: 'Rules',
    free: 'Prefix, suffix, literal find and replace, remove, insert, numbering and case conversion',
    pro: 'Everything in Free plus Regex replace with capture groups and metadata templates',
  },
  {
    feature: 'Sequential numbering',
    free: 'Start, step, digits, separator, placement and selected-only numbering',
    pro: 'Adds reset-per-folder, daily reset, date-based sequences and custom counter tokens',
  },
  {
    feature: 'Folders and filters',
    free: 'Add files or one folder without subfolders; search, extension equals and selected-only filters',
    pro: 'Recursive folder inclusion plus include/exclude extension lists, wildcards and regex filters',
  },
  {
    feature: 'Presets and workflows',
    free: 'Up to 5 simple presets',
    pro: 'Unlimited presets with folders, tags, favorites, rule notes and versioned JSON import/export',
  },
  {
    feature: 'Duplicate and conflict assistance',
    free: 'Conflict rows are shown and block Apply until resolved',
    pro: 'Duplicate target analyzer and Auto-skip conflicts (never overwrites)',
  },
  {
    feature: 'Pro rule preview in Free',
    free: 'Can preview regex and metadata rules; applying a batch that uses them requires Pro',
    pro: 'Can preview and apply Pro rules',
  },
];

export const NAMERLY_LIMITATIONS = [
  'Namerly renames files in their existing directories. It does not rename folders, move or copy files between folders, edit file contents, or act as a file manager.',
  'Batch capacity in Pro is practically bounded by available memory, storage and filesystem behaviour; very large batches can take longer and use more memory.',
  'Undo and recovery depend on the recorded files still matching their expected state. External changes, locked files, permissions and occupied original names can block a safe restore.',
  'Metadata tokens work with the supported metadata the app can read locally. Unsupported or missing metadata follows the chosen fallback policy instead of guessing.',
  'The current release targets Windows 10 (version 1809 or later) and Windows 11, 64-bit. There is no macOS, Linux or mobile version.',
];

export const NAMERLY_FAQS = [
  {
    question: 'What is Namerly?',
    answer:
      'Namerly is a Windows desktop application for safely renaming multiple files in batches. You build ordered rename rules, preview every proposed filename, review conflicts and warnings, then apply the validated plan. Completed batches are recorded in local history with verified undo, and interrupted batches can be recovered from a durable local journal when the file state is unambiguous.',
  },
  {
    question: 'Is Namerly free?',
    answer:
      'Yes. The Free edition includes the complete safe rename workflow: live preview, conflict detection, transactional rename without overwriting, basic rules, undo and local history. Free supports up to 200 ready files per batch, keeps the last 10 resolved batches and stores up to 5 presets. Namerly Pro is optional.',
  },
  {
    question: 'What does Namerly Pro include?',
    answer:
      'Namerly Pro removes the 200-file batch cap and the 10-batch history retention cap. It adds Regex replace with capture groups and metadata/EXIF templates, advanced numbering, recursive folder inclusion, advanced filters, a duplicate target analyzer, Auto-skip conflicts, and unlimited presets with folders, tags, favorites, rule notes and versioned JSON import/export.',
  },
  {
    question: 'Is Namerly Pro a subscription?',
    answer:
      'No. Namerly Pro is a one-time lifetime purchase of US$4.99 through Microsoft Store, not a recurring subscription. Microsoft Store shows the localized price and currency for your market and handles the transaction. Namerly does not receive your payment card details.',
  },
  {
    question: 'Does Namerly require an account?',
    answer:
      'Namerly has no account system, and the Free edition does not require you to sign in. Namerly Pro is purchased through Microsoft Store, which handles the transaction under Microsoft’s terms. The app itself has no cloud sync and no publisher-operated backend.',
  },
  {
    question: 'Are my files uploaded to the cloud?',
    answer:
      'No. File names, paths, file contents and image metadata used for previews and rename tokens are processed locally on your Windows device. Namerly includes no analytics, telemetry, advertising or third-party crash-reporting SDK. Only Microsoft Store APIs are used for Pro product, purchase and license checks. See the Namerly privacy policy for details.',
  },
  {
    question: 'Can I preview filenames before renaming?',
    answer:
      'Yes. The Rename workspace shows the original name and proposed new name for every row, along with its status. You can review conflicts, invalid names, unchanged files and warnings before applying. Preview never writes to disk; Apply rename runs only a validated plan.',
  },
  {
    question: 'Can I undo a rename operation?',
    answer:
      'Yes, when it is safe to do so. History records completed batches locally and offers Undo batch for files that still exist at the expected target, match the recorded file identity where available and have free original names. If a file was moved, changed, deleted or its old name is occupied, Namerly blocks that restore and explains why instead of forcing it.',
  },
  {
    question: 'What happens when filename conflicts are detected?',
    answer:
      'Namerly marks conflicting rows in the preview and disables Apply while selected rows contain a conflict or invalid name. Conflicts include duplicate target names (including Windows case-insensitive collisions), an existing file that is not part of the batch, invalid characters, reserved Windows device names, trailing dots or spaces and path-length issues. Resolve them by adjusting rules, filters or the selection. Pro can Auto-skip conflicts, which excludes those rows without overwriting anything.',
  },
  {
    question: 'Does Namerly work on Windows 10 and Windows 11?',
    answer:
      'Yes. Namerly supports Windows 10 version 1809 or later and Windows 11, 64-bit. It is a Windows desktop application distributed through Microsoft Store, not a browser tool or a macOS/Linux application.',
  },
  {
    question: 'Does Namerly rename folders?',
    answer:
      'No. Namerly renames files only. It can scan a selected folder for files, and Pro can include subfolders recursively, but folders themselves are not renamed and files are not moved out of their directories.',
  },
  {
    question: 'Where can I download Namerly?',
    answer:
      'Download Namerly from its official Microsoft Store listing. TinkerFern links to the Store and does not host an installer. Microsoft Store handles installation, updates, the Free download and any Namerly Pro purchase.',
  },
];

export const NAMERLY_ARTICLES = [
  {
    href: NAMERLY_GETTING_STARTED_PATH,
    label: 'Getting started guide',
    title: 'Namerly getting started: install, preview and rename safely',
    description:
      'A first-time walkthrough of installation, the real workspace, your first batch rename, common scenarios, conflicts and undo.',
  },
  {
    href: NAMERLY_COMPARE_PATH,
    label: 'Competitor comparison',
    title: 'Namerly vs other batch file renamers',
    description:
      'An evidence-based comparison with Bulk Rename Utility, Advanced Renamer and Microsoft PowerToys PowerRename.',
  },
  {
    href: '/guides/namerly-free-vs-pro',
    label: 'Free vs Pro',
    title: 'Namerly Free vs Pro',
    description:
      'What stays free, what Pro adds, and how the US$4.99 one-time lifetime purchase compares with the real limits.',
  },
  {
    href: '/guides/how-to-rename-multiple-files-in-windows',
    label: 'Windows guide',
    title: 'How to rename multiple files in Windows',
    description:
      'Built-in options, PowerShell and desktop renamers compared — plus a safe local workflow for large batches.',
  },
  {
    href: '/guides/how-to-rename-files-with-sequential-numbers',
    label: 'Numbering guide',
    title: 'How to rename files with sequential numbers',
    description:
      'Zero-padded numbering, start and step values, folder resets and practical examples for photos and documents.',
  },
  {
    href: '/guides/how-to-rename-photo-files-in-bulk',
    label: 'Photo workflow',
    title: 'How to rename photo files in bulk',
    description:
      'Use date, camera and image-dimension metadata in Namerly Pro while keeping photos and EXIF data local.',
  },
  {
    href: '/guides/how-to-avoid-file-renaming-conflicts',
    label: 'Safety guide',
    title: 'How to avoid file renaming conflicts',
    description:
      'Why duplicate targets and invalid names happen, how preview catches them, and how to fix a blocked batch.',
  },
];

export const NAMERLY_COMPETITOR_SOURCES = [
  {
    name: 'Microsoft Store — Namerly',
    url: NAMERLY_STORE_URL,
  },
  {
    name: 'Bulk Rename Utility — official site and features',
    url: 'https://www.bulkrenameutility.co.uk/Features.php',
  },
  {
    name: 'Bulk Rename Utility — buy and licensing',
    url: 'https://www.bulkrenameutility.co.uk/Buy.php',
  },
  {
    name: 'Advanced Renamer — official site',
    url: 'https://www.advancedrenamer.com/',
  },
  {
    name: 'Advanced Renamer — compare licenses',
    url: 'https://www.advancedrenamer.com/compare',
  },
  {
    name: 'Advanced Renamer — name collision rules',
    url: 'https://www.advancedrenamer.com/user_guide/name_collision_rules',
  },
  {
    name: 'Advanced Renamer — undo batch',
    url: 'https://www.advancedrenamer.com/user_guide/undo_batch',
  },
  {
    name: 'Microsoft Learn — PowerRename utility for Windows',
    url: 'https://learn.microsoft.com/en-us/windows/powertoys/powerrename',
  },
];

export const NAMERLY_LAST_VERIFIED = '2026-12-21';
