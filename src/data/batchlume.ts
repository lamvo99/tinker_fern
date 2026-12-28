/**
 * Verified Batchlume product content for the TinkerFern website.
 *
 * Facts and screenshots were checked against the Batchlume repository release
 * material, the launch article and the Microsoft Store listing on 25 December
 * 2026. Prices outside the US are localized by Microsoft Store; do not invent
 * ratings, testimonials, awards or download statistics here.
 */
import { BATCHLUME_STORE_URL, BATCHLUME_STORE_URL_VI, storeCampaignUrl } from '../lib/store-links';

export { BATCHLUME_STORE_URL, BATCHLUME_STORE_URL_VI };

export const BATCHLUME_PRODUCT_PATH = '/apps/batchlume';
export const BATCHLUME_PRIVACY_PATH = '/privacy/batchlume';
export const BATCHLUME_ARTICLE_PATH = '/guides/introducing-batchlume-batch-image-studio';
export const BATCHLUME_LAST_VERIFIED = '2026-12-25';

export interface BatchlumeScreenshot {
  id: string;
  basePath: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
}

export const BATCHLUME_SCREENSHOTS: BatchlumeScreenshot[] = [
  {
    id: '01-dashboard',
    basePath: '/batchlume/01-dashboard',
    width: 1584,
    height: 900,
    alt: 'Batchlume Queue screen with eight ecommerce product images marked Ready, a batch counter showing 8 of 50 images, an output summary and Preview and Process buttons.',
    title: 'Queue and batch overview',
    caption:
      'The Queue shows mixed PNG and JPEG product images in the Free edition. The summary strip reports the active workflow: Fit 1080×1080, 1:1 crop, JPEG quality 82, text watermark and rename.',
  },
  {
    id: '02-workflow',
    basePath: '/batchlume/02-workflow',
    width: 1584,
    height: 900,
    alt: 'Batchlume Workflow screen showing text watermark controls with Batchlume Demo text, bottom-right position, 4 percent size, 55 percent opacity, 3 percent margin, and rename prefix shop- with suffix -1080.',
    title: 'Workflow controls',
    caption:
      'The Workflow tab makes each decision visible and editable. This demo sets a bottom-right text watermark and a shop- prefix with a -1080 suffix; the summary bar shows the complete pipeline.',
  },
  {
    id: '03-preview-before-after',
    basePath: '/batchlume/03-preview-before-after',
    width: 1584,
    height: 900,
    alt: 'Batchlume side-by-side preview comparing a ceramic mug source image with the encoded JPEG result, with a result panel showing 1200 by 1500 pixels, JPEG format, estimated size 58.7 KB and quality 86.',
    title: 'Actual encoded preview',
    caption:
      'The Pro side-by-side preview compares the source with the actual encoded JPEG, not a drawn approximation. The result panel reports dimensions, format, estimated size and the quality setting used.',
  },
  {
    id: '04-results',
    basePath: '/batchlume/04-results',
    width: 1584,
    height: 900,
    alt: 'Batchlume Results screen showing 8 saved, 0 skipped, 0 failed and 400 KB space saved, followed by eight saved output rows with file paths and sizes.',
    title: 'Completed run and results',
    caption:
      'A completed demo run saved all eight outputs and reported 400 KB saved. Each row keeps the source name visible alongside the output path and final size.',
  },
  {
    id: '07-multi-output-workflow',
    basePath: '/batchlume/07-multi-output-workflow',
    width: 1584,
    height: 900,
    alt: 'Batchlume workflow editor showing three enabled output profiles: Web 1200 with a -web suffix and JPEG quality 80, Social 1080 with -social and quality 82, and Thumbnail 400 with -thumb and quality 75.',
    title: 'Multi-output workflow',
    caption:
      'One Pro workflow can write a master and web-sized copies in a single pass. These three profiles target 1200 px, 1080 px and 400 px outputs with separate suffixes and JPEG qualities.',
  },
  {
    id: '06-watch-folder-automation',
    basePath: '/batchlume/06-watch-folder-automation',
    width: 1584,
    height: 900,
    alt: 'Batchlume Automation screen showing an active local Watch Folder rule called Ecommerce drops to Web JPEG, Monitoring status, Include subfolders, and counters showing 1 processed, 0 failed and 0 skipped.',
    title: 'Local Watch Folder automation',
    caption:
      'The Pro Automation screen shows an active local Watch Folder rule after processing a dropped image. The rule processes new stable images only while Batchlume is open.',
  },
  {
    id: '10-cli',
    basePath: '/batchlume/10-cli',
    width: 1584,
    height: 900,
    alt: 'Windows PowerShell window showing Batchlume CLI validating a workflow and processing six images to WebP at quality 80, with six OK lines, output bytes, duration and a Completed message.',
    title: 'Command-line automation',
    caption:
      'The real batchlume-cli.exe validates a saved workflow and processes six WebP files from PowerShell, with per-file results and summary counts.',
  },
];

export const BATCHLUME_AUDIENCES = [
  'Ecommerce sellers preparing consistent product images for marketplace listings',
  'Bloggers and content creators exporting web-ready JPEG or WebP sets',
  'Photographers delivering repeatable web, social and thumbnail sizes',
  'Small teams that want saved local workflows without an account or cloud upload',
];

export const BATCHLUME_FEATURE_GROUPS = [
  {
    title: 'Workflow-first batch processing',
    badge: 'Free & Pro',
    description:
      'Save one repeatable pipeline for resize, crop, padding, format, compression, watermarking and renaming instead of editing files one by one.',
    points: [
      'Resize and crop with built-in presets or your own workflow',
      'JPEG, PNG, WebP, BMP and TIFF output options',
      'Prefix, suffix and sequence filename rules',
      'Real preview of the encoded result before writing outputs',
    ],
  },
  {
    title: 'Safe local export',
    badge: 'Free & Pro',
    description:
      'Sources are opened read-only, never used as an output destination, and outputs are written through a verified temporary file before the final rename.',
    points: [
      'Per-file results with saved, skipped and failed counts',
      'Collision handling with skip, keep both, overwrite or ask options',
      'Optional CSV report for a completed run',
      'No account, no cloud upload and no publisher backend',
    ],
  },
  {
    title: 'Side-by-side preview',
    badge: 'Pro',
    description:
      'Check framing, watermark legibility and output weight using the actual encoded output rather than an approximation.',
    points: [
      'Source and encoded result compared side by side',
      'Estimated output size and quality shown before processing',
      'Real preview of changed crop, padding, format and watermark settings',
    ],
  },
  {
    title: 'Multi-output profiles and scale',
    badge: 'Pro',
    description:
      'Pro removes the 50-image Free batch cap and adds production controls for larger or repeated jobs.',
    points: [
      'No artificial batch cap; practical limits depend on device memory, disk and time',
      'Up to 3 extra output profiles in one pass with separate suffixes and qualities',
      'Unlimited custom presets and history up to 500 records',
      'Custom crop anchors, fill/exact resize, padding, upscale and stretch controls',
      'Best-effort target file size for JPEG and WebP with honest met/not-met reporting',
    ],
  },
  {
    title: 'Watch Folder and CLI automation',
    badge: 'Pro',
    description:
      'Batchlume Pro adds a local Watch Folder and batchlume-cli.exe for repeatable workflows without a cloud service.',
    points: [
      'Watch Folder processes new stable images while Batchlume is open',
      'Content-hash dedupe, retry settings and output-subtree exclusion',
      'CLI validation, dry runs, JSON output, recursion, collision policies and documented exit codes',
      'Verified Pro licences work offline for up to 30 days before rechecking with Microsoft Store',
    ],
  },
];

export const BATCHLUME_WORKFLOW_STEPS = [
  {
    title: 'Add images or a folder',
    description:
      'Drag and drop images or folders into the Queue. Batchlume reads format, dimensions and file size and shows thumbnails.',
  },
  {
    title: 'Choose or edit a workflow',
    description:
      'Pick a built-in preset or define resize, crop, padding, format, quality, watermark and rename settings once. Free includes up to 3 custom presets; Pro adds unlimited presets and output profiles.',
  },
  {
    title: 'Preview the actual encoded result',
    description:
      'Preview renders the encoded output, not a drawn mock-up. Free includes real preview; Pro adds side-by-side comparison and target-size controls.',
  },
  {
    title: 'Process and review the results',
    description:
      'Run the batch and review saved, skipped and failed rows. Source files stay untouched and collisions never silently overwrite unless that policy is explicitly chosen.',
  },
  {
    title: 'Automate when needed',
    description:
      'Pro users can save workflows for Watch Folder drops or run them from batchlume-cli.exe. Monitoring runs while Batchlume is open.',
  },
];

export const BATCHLUME_FREE_PRO_ROWS = [
  {
    feature: 'Batch size',
    free: 'Up to 50 images per batch; excess stays queued',
    pro: 'No artificial batch cap; practical limits depend on device memory, disk and time',
  },
  {
    feature: 'Resize, crop and padding',
    free: 'Basic resize and five centre crop ratios',
    pro: 'Custom crop ratio and anchor, fill/exact resize, padding/canvas, upscale and stretch controls',
  },
  {
    feature: 'Compression',
    free: 'Quality controls for supported output formats',
    pro: 'Best-effort target file size for JPEG and WebP with honest met/not-met reporting',
  },
  {
    feature: 'Watermark and filenames',
    free: 'Basic text watermark; prefix, suffix and sequence rename',
    pro: 'Logo watermark, advanced placement, rotation, tiling and filename tokens',
  },
  {
    feature: 'Presets and outputs',
    free: 'Built-in presets and up to 3 custom presets',
    pro: 'Unlimited custom presets, up to 3 extra output profiles and source-subfolder preservation',
  },
  {
    feature: 'Preview, history and portability',
    free: 'Real preview and 20 local history records',
    pro: 'Side-by-side preview, JSON workflow import/export and history up to 500 records',
  },
  {
    feature: 'Automation',
    free: 'None',
    pro: 'Watch Folder while Batchlume is open, plus batchlume-cli.exe automation',
  },
];

export const BATCHLUME_SAFETY_POINTS = [
  {
    title: 'Images stay on your PC',
    description:
      'Decoding, transforms, encoding, thumbnails, metadata reads and text watermark rasterisation all happen locally. There is no Batchlume backend, account system or cloud image processing.',
  },
  {
    title: 'Sources stay read-only',
    description:
      'Batchlume opens queued source images read-only, never uses a queued source path as an output destination, and writes through a verified temporary file before the final rename.',
  },
  {
    title: 'Local data, not pixels',
    description:
      'Settings, presets, history, Watch Folder rules and licence status live in local SQLite under %APPDATA%\\Batchlume\\Batchlume. History stores paths and results, not image pixels.',
  },
  {
    title: 'Only Store licensing talks to the network',
    description:
      'The optional Microsoft Store bridge handles Pro product queries, purchases and licence rechecks. Free image processing works offline and does not depend on Store availability.',
  },
  {
    title: 'No analytics or ad SDKs',
    description:
      'Batchlume includes no analytics, telemetry, advertising identifiers or third-party crash-reporting SDK. The Batchlume privacy policy explains local logs, history and uninstall behaviour.',
  },
];

export const BATCHLUME_LIMITATIONS = [
  'Windows 10 and Windows 11 x64 only. There is no macOS, Linux, web or mobile version.',
  'Supported inputs are JPEG, PNG, WebP, BMP, TIFF and static GIF; outputs are JPEG, PNG, WebP, BMP and TIFF. HEIC/HEIF, AVIF and camera RAW are not supported.',
  'Animated GIF and animated WebP use the first frame.',
  'Watch Folder runs only while Batchlume is open; it is not a background Windows service.',
  'Free is limited to 50 images per batch, 20 local history records and 3 custom presets.',
  'The free edition is a complete basic workflow, not a full photo editor: RAW development, AI background removal, AI upscaling and full image retouching are out of scope.',
];

export const BATCHLUME_FAQS = [
  {
    question: 'What is Batchlume?',
    answer:
      'Batchlume is a local-first Windows desktop app for repeatable batch image work: resize, crop, convert, compress, add a watermark and rename images through one saved workflow. It is built for product listings, blog images, social crops and other repeated image jobs.',
  },
  {
    question: 'Is Batchlume free?',
    answer:
      'Yes. The Microsoft Store listing is a free download. Free handles up to 50 images per batch with basic resize, five centre crop ratios, JPEG/PNG/WebP/BMP/TIFF output, text watermark, prefix/suffix/sequence rename, real preview, safe export and 20 local history records. There is no Batchlume watermark on Free output and no ads.',
  },
  {
    question: 'What does Batchlume Pro include and cost?',
    answer:
      'Batchlume Pro Lifetime is an optional one-time durable add-on. In the US Microsoft Store it was listed at US$14.49 on 25 December 2026; Microsoft Store localizes the price by market, so the Store or in-app upgrade screen is authoritative for your region. Pro removes the 50-image cap and adds custom crop controls, target-size compression, advanced and logo watermarks, filename tokens, unlimited presets, up to 3 extra output profiles, side-by-side preview, 500 history records, Watch Folder and batchlume-cli.exe automation.',
  },
  {
    question: 'Does Batchlume upload my images?',
    answer:
      'No. Image decoding, transforms, encoding, thumbnails, metadata reads and watermark rasterisation happen locally on your Windows PC. Batchlume has no publisher-operated backend, no account system and no cloud image processing. The only network path is the Microsoft Store bridge for optional Pro product, purchase and licence checks.',
  },
  {
    question: 'Which image formats does Batchlume support?',
    answer:
      'Inputs are JPEG, PNG, WebP, BMP, TIFF and static GIF. Outputs are JPEG, PNG, WebP, BMP or TIFF. HEIC/HEIF, AVIF and camera RAW are not supported in version 1.1.1, and animated GIF or WebP files use their first frame.',
  },
  {
    question: 'Does Batchlume work offline?',
    answer:
      'Free image processing works offline and does not depend on Microsoft Store availability. A verified Pro licence is cached locally and can work offline for up to 30 days before rechecking with the Store.',
  },
  {
    question: 'How do Watch Folder and the CLI work?',
    answer:
      'They are Pro features. Watch Folder monitors a local folder while Batchlume is open and processes new stable images with a saved workflow, content-hash dedupe and retry settings. batchlume-cli.exe reuses the same engine and supports validation, dry runs, JSON output, recursion, collision policies and documented exit codes.',
  },
  {
    question: 'Where can I download Batchlume?',
    answer:
      'Download Batchlume from its official Microsoft Store listing. TinkerFern links to the Store and does not host an installer. Microsoft Store handles installation, updates, the Free download and any Batchlume Pro Lifetime purchase.',
  },
];

export const BATCHLUME_ARTICLES = [
  {
    href: BATCHLUME_ARTICLE_PATH,
    label: 'Launch guide',
    title: 'Introducing Batchlume: A Practical Batch Image Studio for Windows',
    description:
      'A source-backed walkthrough of Batchlume 1.1.x: workflow screenshots, Free vs Pro, pricing, local-first privacy and an official-source comparison.',
  },
  {
    href: '/guides/image-compression-basics',
    label: 'Compression guide',
    title: 'Image compression basics',
    description: 'How quality, dimensions and format interact before you export a batch.',
  },
  {
    href: '/guides/remove-exif-metadata',
    label: 'Metadata guide',
    title: 'Remove EXIF and GPS metadata from photos',
    description: 'Why sharing photos can reveal location data and how local tools remove it.',
  },
];

export function batchlumeStoreUrl(campaign: string, locale: 'en' | 'vi' = 'en'): string {
  return storeCampaignUrl(locale === 'vi' ? BATCHLUME_STORE_URL_VI : BATCHLUME_STORE_URL, campaign);
}
