import type { CategoryId } from '../data/categories';

export type ToolId =
  | 'json-formatter'
  | 'text-toolkit'
  | 'text-diff'
  | 'base64'
  | 'qr-generator'
  | 'password-generator'
  | 'uuid-generator'
  | 'color-palette'
  | 'color-converter'
  | 'percentage-calculator'
  | 'date-calculator'
  | 'unit-converter'
  | 'image-compressor'
  | 'word-counter'
  | 'url-encoder-decoder'
  | 'unix-timestamp-converter'
  | 'hash-generator'
  | 'jwt-decoder'
  | 'json-to-csv'
  | 'csv-to-json'
  | 'case-converter'
  | 'remove-duplicate-lines'
  | 'sort-lines'
  | 'remove-extra-spaces'
  | 'jpg-to-pdf'
  | 'merge-pdf'
  | 'split-pdf'
  | 'color-contrast-checker'
  | 'image-to-base64'
  | 'json-yaml'
  | 'organize-pdf'
  | 'exif-remover'
  | 'favicon-generator'
  | 'pdf-to-jpg'
  | 'pdf-to-text'
  | 'pdf-workspace'
  | 'heic-to-jpg'
  | 'csv-cleaner';

export type OfflineSupport = 'verified' | 'partial' | 'not-guaranteed';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ToolSeo {
  /** Page <title>. Kept concise and unique per tool. */
  title: string;
  description: string;
  intro: string;
  /** Short, concrete usage steps rendered as visible page content. */
  howItWorks: string[];
  /** Only real, tool-specific questions. */
  faq: FaqItem[];
  /** Visible limitations / supported formats section. */
  limitations: string[];
}

export interface ToolDefinition {
  id: ToolId;
  slug: string;
  name: string;
  shortDescription: string;
  category: CategoryId;
  keywords: string[];
  icon: string;
  featured: boolean;
  /** Ordering weight for the popular list (lower first). */
  popularity: number;
  relatedToolIds: ToolId[];
  /** Guide slugs rendered as "Read the guide" links on the tool page. */
  relatedGuides: string[];
  /** Verified app ids that solve a deeper workflow for this tool. */
  relatedApps: string[];
  localProcessing: true;
  offlineSupport: OfflineSupport;
  inputTypes: string[];
  outputTypes: string[];
  maxInputBytes?: number;
  /** Date the tool content and behavior were last reviewed (ISO 8601). */
  reviewedAt: string;
  seo: ToolSeo;
  status: 'published' | 'draft';
}

const TOOLS_RAW: Array<Omit<ToolDefinition, 'status'> & { status?: ToolDefinition['status'] }> = [
  {
    id: 'json-formatter',
    slug: 'json-formatter',
    name: 'JSON Formatter & Validator',
    shortDescription: 'Format, minify and validate JSON with precise error locations.',
    category: 'text-data',
    keywords: ['json formatter', 'json validator', 'json beautifier', 'minify json', 'json pretty print'],
    icon: 'braces',
    featured: true,
    popularity: 14,
    relatedToolIds: ['base64', 'text-toolkit', 'text-diff'],
    relatedGuides: ['json-formatting-validation', 'csv-vs-json'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['JSON text'],
    outputTypes: ['Formatted JSON', 'Minified JSON', 'Validation result'],
    maxInputBytes: 10 * 1024 * 1024,
    reviewedAt: '2026-12-08',
    seo: {
      title: 'JSON Formatter & Validator',
      description:
        'Format, minify and validate JSON in your browser. Get line and column errors, choose indentation, and download the result. No upload.',
      intro:
        'Paste JSON to validate it and produce a clean, readable version. The formatter runs entirely in your browser, so configuration files, API payloads and tokens are never transmitted.',
      howItWorks: [
        'Paste or type JSON into the input area, or load a .json file from your device.',
        'Choose an indentation, then select Format, Minify or Validate.',
        'Copy the result or download it as a .json file. Invalid input keeps your original text and shows where parsing failed.',
      ],
      faq: [
        {
          question: 'Does the formatter change my data?',
          answer:
            'Only whitespace between tokens is normalized. Values, key order and types are preserved as parsed by your browser. Duplicate keys are resolved the same way JSON.parse resolves them: the last value wins.',
        },
        {
          question: 'Why is my JSON rejected even though it looks fine?',
          answer:
            'Standard JSON does not allow trailing commas, comments, unquoted keys or single-quoted strings. This tool follows the strict JSON grammar, so those common JavaScript-style affordances produce a parse error with a location.',
        },
        {
          question: 'Is there an input size limit?',
          answer:
            'Input is limited to 1 MiB of text so the tab stays responsive. A warning appears above 256 KiB. Larger payloads should be handled with a command-line tool or a streaming parser.',
        },
      ],
      limitations: [
        'Strict JSON only: no comments, trailing commas or JavaScript expressions.',
        'Maximum input is 1 MiB of UTF-8 text.',
        'Formatting normalizes whitespace and does not reorder keys.',
      ],
    },
  },
  {
    id: 'text-toolkit',
    slug: 'text-toolkit',
    name: 'Text Toolkit',
    shortDescription: 'Change case, clean up, sort and count lines and characters.',
    category: 'text-data',
    keywords: ['text tools', 'case converter', 'word counter', 'remove duplicate lines', 'sort lines'],
    icon: 'type',
    featured: true,
    popularity: 17,
    relatedToolIds: ['word-counter', 'case-converter', 'remove-duplicate-lines', 'sort-lines', 'remove-extra-spaces'],
    relatedGuides: ['json-formatting-validation', 'yaml-vs-json'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text'],
    outputTypes: ['Transformed text', 'Counts'],
    maxInputBytes: 1024 * 1024,
    reviewedAt: '2026-12-28',
    seo: {
      title: 'Text Toolkit — Case & Line Tools',
      description:
        'Convert case, trim lines, remove blank or duplicate lines, sort and reverse lines, and count words in any script locally.',
      intro:
        'A focused set of text transformations for drafts, data files and code comments. Every operation previews its result before you copy or download it, and your text stays in the browser. Word counts use Intl.Segmenter so Japanese, Chinese and Thai text without spaces is segmented instead of counted as one block.',
      howItWorks: [
        'Paste or type text into the input area.',
        'Pick a case or cleanup action, or use a line operation such as sort or deduplicate.',
        'Review the preview and counts, then copy or download the result. Reset restores an empty workbench.',
      ],
      faq: [
        {
          question: 'Is word counting accurate for every language?',
          answer:
            'Word counts use Intl.Segmenter word boundaries. Space-separated languages such as English and Vietnamese count naturally, and Chinese, Japanese and Thai text without spaces is segmented by the browser’s Unicode dictionary instead of counting as one run. Accuracy for those languages still depends on the browser’s ICU data.',
        },
        {
          question: 'When should I use Text Toolkit instead of the dedicated case or line tools?',
          answer:
            'Use Text Toolkit when a task mixes steps — for example trim lines, deduplicate, sort and change case in one page with live counts. Use the dedicated Case Converter, Remove Duplicate Lines, Sort Lines or Remove Extra Spaces pages when you want a single focused action and fewer controls. Both run locally with the same underlying engine.',
        },
        {
          question: 'How does title case work?',
          answer:
            'It is simple word-boundary logic: the first letter of each whitespace-separated word is upper-cased and the rest is lower-cased. It is not linguistic title casing and does not special-case small words.',
        },
        {
          question: 'Which duplicate line is kept?',
          answer:
            'The first occurrence is kept and the original order is preserved. You can optionally trim surrounding whitespace before comparing lines.',
        },
      ],
      limitations: [
        'Line endings are normalized to LF in output.',
        'Sorting is deterministic by Unicode code point by default.',
        'Maximum input is 1 MiB of UTF-8 text.',
        'Word segmentation depends on browser Intl.Segmenter support and its language data.',
      ],
    },
  },
  {
    id: 'text-diff',
    slug: 'text-diff',
    name: 'Text Diff Checker',
    shortDescription: 'Compare two texts and see added, removed and unchanged lines.',
    category: 'text-data',
    keywords: ['text diff', 'compare text', 'diff checker', 'line diff', 'document comparison'],
    icon: 'diff',
    featured: true,
    popularity: 18,
    relatedToolIds: ['text-toolkit', 'json-formatter', 'base64'],
    relatedGuides: ['json-formatting-validation', 'yaml-vs-json'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Two plain-text documents'],
    outputTypes: ['Line diff', 'Copyable unified diff'],
    maxInputBytes: 512000,
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Text Diff Checker — Compare Two Texts',
      description:
        'Compare two texts and review added, removed and unchanged lines with text labels as well as color. Deterministic line diff, copyable unified output, no upload.',
      intro:
        'Paste an original and a revised document to see exactly which lines changed. The comparison is a deterministic line-based diff, and the result is labelled in text so it works for color-blind and screen-reader users.',
      howItWorks: [
        'Paste the original text in the left panel and the revised text in the right panel.',
        'Select Compare. Added and removed lines are marked with symbols and words, not color alone.',
        'Copy the unified diff or reset both panels to start again.',
      ],
      faq: [
        {
          question: 'Are CRLF and LF line endings treated differently?',
          answer:
            'Line endings are normalized for comparison, so a Windows file and a Unix file with identical content compare as equal. The tool notes when normalization occurred.',
        },
        {
          question: 'How large can each document be?',
          answer:
            'Each side is limited to 500 KiB. Above that the diff becomes slow on low-end devices, so the tool refuses the comparison instead of freezing the tab.',
        },
        {
          question: 'Does it compare words or characters inside a line?',
          answer:
            'This is a line-based diff, matching how code review tools present changes. A modified line is shown as one removal plus one addition; intra-line highlighting is not part of this version.',
        },
      ],
      limitations: [
        'Line-based comparison only; no intra-line character highlighting.',
        'Each side is limited to 500 KiB.',
        'Line endings are normalized to LF for comparison.',
      ],
    },
  },
  {
    id: 'base64',
    slug: 'base64',
    name: 'Base64 Encoder / Decoder',
    shortDescription: 'Encode UTF-8 text to Base64 or decode it back safely.',
    category: 'developer',
    keywords: ['base64 encode', 'base64 decode', 'base64 converter', 'utf-8 base64'],
    icon: 'binary',
    featured: true,
    popularity: 24,
    relatedToolIds: ['json-formatter', 'text-toolkit', 'uuid-generator', 'image-to-base64'],
    relatedGuides: [
      'json-formatting-validation',
      'jwt-structure-common-mistakes',
      'url-encoding-explained',
      'base64-explained',
    ],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['UTF-8 text', 'Base64 text'],
    outputTypes: ['Base64 text', 'UTF-8 text'],
    maxInputBytes: 1024 * 1024,
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Base64 Encoder & Decoder',
      description:
        'Encode text to Base64 or decode Base64 back to UTF-8 in your browser. Strict validation rejects malformed input. Unicode and emoji safe, nothing uploaded.',
      intro:
        'Convert UTF-8 text to Base64 and back without leaving the page. Encoding uses the browser text encoder, so accented characters, Vietnamese diacritics and emoji round-trip correctly instead of breaking like raw btoa calls.',
      howItWorks: [
        'Choose Encode or Decode.',
        'Paste text. Encode treats input as UTF-8; Decode expects standard Base64 with correct padding.',
        'Copy the output, download it as a text file, or swap input and output to reverse the operation.',
      ],
      faq: [
        {
          question: 'Why does btoa fail on accented text?',
          answer:
            'btoa only accepts Latin-1 code units. This tool first encodes text to UTF-8 bytes with TextEncoder and then converts those bytes to Base64, which is why Unicode survives the round trip.',
        },
        {
          question: 'Which Base64 variants are accepted?',
          answer:
            'Standard Base64 with the +/ alphabet and = padding. URL-safe Base64 (- and _) and missing padding are rejected with a clear message so decoded output is never silently wrong.',
        },
        {
          question: 'Can I decode binary files?',
          answer:
            'This version is text-oriented and decodes to UTF-8 with fatal validation. Binary decoding is out of scope because displaying arbitrary bytes as text would produce misleading output.',
        },
      ],
      limitations: [
        'Standard Base64 alphabet only; URL-safe variants are rejected.',
        'Decoded bytes must be valid UTF-8.',
        'Maximum input is 1 MiB of text.',
      ],
    },
  },
  {
    id: 'qr-generator',
    slug: 'qr-generator',
    name: 'QR Code Generator',
    shortDescription: 'Create downloadable PNG or SVG QR codes for URLs, text and Wi-Fi.',
    category: 'generators',
    keywords: ['qr code generator', 'qr code png', 'qr code svg', 'wifi qr code'],
    icon: 'qr',
    featured: true,
    popularity: 34,
    relatedToolIds: ['color-palette', 'uuid-generator', 'image-compressor', 'color-contrast-checker'],
    relatedGuides: ['qr-code-use-cases'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['URL', 'Plain text', 'Wi-Fi credentials'],
    outputTypes: ['PNG image', 'SVG image'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'QR Code Generator — PNG & SVG',
      description:
        'Generate QR codes for links, plain text or Wi-Fi networks. Choose size and download a PNG or clean SVG. All encoding happens locally in your browser.',
      intro:
        'Create a scannable QR code for a link, a short message or a Wi-Fi network, then download it as a PNG for print or a crisp SVG for design work. The payload is encoded in your browser and never stored.',
      howItWorks: [
        'Choose URL, Text or Wi-Fi mode and fill in the fields.',
        'Adjust the export size if needed and select Generate.',
        'Check the preview, then download PNG or SVG. Low-contrast color combinations are rejected before generation.',
      ],
      faq: [
        {
          question: 'What does the Wi-Fi QR code contain?',
          answer:
            'It uses the common WIFI: payload format with SSID, security type and password, escaping reserved characters. Scanning it offers to join the network; this page never connects to anything itself.',
        },
        {
          question: 'Is the QR code tracked or expiring?',
          answer:
            'No. The QR content is encoded directly with no redirect service and no expiry. It keeps working as long as the destination URL itself exists.',
        },
        {
          question: 'Why is my long text rejected?',
          answer:
            'QR codes have finite capacity that depends on error correction. If the payload exceeds it, the generator reports the limit instead of producing an unscannable code.',
        },
      ],
      limitations: [
        'Payload capacity depends on QR error correction (up to roughly 2,900 bytes).',
        'SVG export is a static image with no embedded scripts.',
        'The generator does not shorten URLs or host content.',
      ],
    },
  },
  {
    id: 'password-generator',
    slug: 'password-generator',
    name: 'Password Generator',
    shortDescription: 'Generate strong random passwords with the Web Crypto API.',
    category: 'security',
    keywords: ['password generator', 'strong password', 'random password', 'secure password'],
    icon: 'key',
    featured: true,
    popularity: 38,
    relatedToolIds: ['uuid-generator', 'base64', 'qr-generator'],
    relatedGuides: ['naming-workflow', 'hash-functions-explained', 'password-length'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Length and character options'],
    outputTypes: ['Generated password'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Password Generator — Secure & Local',
      description:
        'Generate strong passwords with crypto.getRandomValues. Choose length, character groups and ambiguous-character exclusion. Nothing is stored, logged or sent.',
      intro:
        'Create a random password using the browser’s cryptographic random number generator. The password exists only in this tab: it is not saved, added to history, placed in the URL or sent over the network.',
      howItWorks: [
        'Set a length between 8 and 128 characters and choose at least one character group.',
        'Select Generate. Every selected group is guaranteed to appear, then the result is shuffled with cryptographic randomness.',
        'Reveal, copy or regenerate. Leaving the page or resetting discards the secret.',
      ],
      faq: [
        {
          question: 'How is the password randomized?',
          answer:
            'Characters are chosen with crypto.getRandomValues using rejection sampling to avoid modulo bias, then shuffled with the same cryptographic source. Math.random is never used.',
        },
        {
          question: 'Is the password ever saved?',
          answer:
            'No. It is not written to localStorage, sessionStorage, cookies, the URL or console, and no analytics event includes it. Copying places it on the operating system clipboard, which may keep clipboard history.',
        },
        {
          question: 'What does “exclude ambiguous characters” do?',
          answer:
            'It removes characters that are easy to confuse in many fonts, such as I, l, 1, O and 0. This slightly reduces the character pool and therefore the entropy per character.',
        },
      ],
      limitations: [
        'Length is limited to 8–128 characters.',
        'Password strength depends on the length and groups you choose.',
        'This page cannot protect a password after you paste it into another service.',
      ],
    },
  },
  {
    id: 'uuid-generator',
    slug: 'uuid-generator',
    name: 'UUID Generator (v4 & v7)',
    shortDescription: 'Generate RFC 9562 version 4 or version 7 UUIDs.',
    category: 'developer',
    keywords: ['uuid generator', 'guid generator', 'uuid v4', 'uuid v7', 'time ordered uuid'],
    icon: 'fingerprint',
    featured: false,
    popularity: 29,
    relatedToolIds: ['password-generator', 'base64', 'json-formatter', 'hash-generator'],
    relatedGuides: ['naming-workflow', 'uuid-v4-vs-v7'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Count', 'Version 4 or 7'],
    outputTypes: ['UUID list', 'TXT file'],
    reviewedAt: '2026-12-07',
    seo: {
      title: 'UUID Generator – v4 & v7',
      description:
        'Generate version 4 or time-ordered version 7 UUIDs in your browser. Up to 100 at once, copy all or download, no account or upload.',
      intro:
        'Create UUIDs for database keys, request IDs and test fixtures. Choose random version 4 or time-ordered version 7, generate up to 100 values and copy them without sending anything to a server.',
      howItWorks: [
        'Choose version 4 (random) or version 7 (time-ordered).',
        'Enter how many UUIDs you need, from 1 to 100, and generate.',
        'Copy one value, copy all, or download the list as text.',
      ],
      faq: [
        {
          question: 'What is the difference between UUID v4 and v7?',
          answer:
            'Version 4 is 122 random bits. Version 7 starts with a 48-bit Unix millisecond timestamp followed by random data, so new values sort close to creation order. v7 is useful for database keys; v4 reveals no time information.',
        },
        {
          question: 'Are these real RFC 9562 UUIDs?',
          answer:
            'Yes. The version nibble and RFC variant bits are set correctly for v4 and v7. Random parts use crypto.getRandomValues, or crypto.randomUUID for v4 when available.',
        },
        {
          question: 'Can two generated UUIDs collide?',
          answer:
            'Both versions carry at least 74 random bits. Collisions are theoretically possible but practically negligible; no generator can guarantee absolute uniqueness.',
        },
        {
          question: 'Are UUIDs stored anywhere?',
          answer:
            'No. They exist only on the page until you copy or download them, and they are never written to storage or sent over the network.',
        },
      ],
      limitations: [
        'Version 4 and version 7 only.',
        'Maximum 100 UUIDs per batch.',
        'Randomness quality depends on the browser crypto implementation.',
      ],
    },
  },
  {
    id: 'color-palette',
    slug: 'color-palette',
    name: 'Color Palette Generator',
    shortDescription: 'Build harmonious palettes and check text contrast.',
    category: 'design',
    keywords: ['color palette generator', 'complementary colors', 'color scheme', 'contrast checker'],
    icon: 'palette',
    featured: true,
    popularity: 30,
    relatedToolIds: ['color-converter', 'qr-generator', 'image-compressor', 'color-contrast-checker'],
    relatedGuides: ['color-contrast-basics'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Seed color', 'Palette mode', 'Count'],
    outputTypes: ['HEX swatches', 'CSS variables', 'JSON'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Color Palette Generator',
      description:
        'Generate analogous, complementary, triadic or monochromatic palettes from a seed color. Copy HEX values, export CSS variables or JSON, and check WCAG contrast.',
      intro:
        'Start from a seed color and produce a deterministic palette you can use in a design system. Each swatch is labelled with its HEX value, and a contrast checker reports WCAG AA results for text on each color.',
      howItWorks: [
        'Enter a HEX color or pick one with the native color picker.',
        'Choose a harmony mode and a palette size from 3 to 8 colors.',
        'Copy individual values, export all colors as CSS variables or JSON, and review contrast results for white and dark text.',
      ],
      faq: [
        {
          question: 'Are the palettes perceptually uniform?',
          answer:
            'No claim of perceptual uniformity is made. Palettes are generated with HSL hue and lightness rotations, which are predictable and reproducible but not perceptually even like OKLCH.',
        },
        {
          question: 'How is the contrast ratio calculated?',
          answer:
            'The tool uses the WCAG relative luminance formula and the (L1 + 0.05) / (L2 + 0.05) ratio. Black on white reports 21:1, and AA thresholds are 4.5:1 for normal text and 3:1 for large text.',
        },
        {
          question: 'Does the same seed always produce the same palette?',
          answer:
            'Yes. Generation is deterministic for a given seed, mode and count, with no random values involved, so you can reproduce a palette later by entering the same inputs.',
        },
      ],
      limitations: [
        'Palette sizes range from 3 to 8 colors.',
        'Uses HSL rotations, not OKLCH perceptual spacing.',
        'Alpha colors are not supported in this version.',
      ],
    },
  },
  {
    id: 'color-converter',
    slug: 'color-converter',
    name: 'Color Converter',
    shortDescription: 'Convert between HEX, RGB and HSL with validation.',
    category: 'design',
    keywords: ['color converter', 'hex to rgb', 'rgb to hsl', 'hsl to hex'],
    icon: 'droplet',
    featured: true,
    popularity: 31,
    relatedToolIds: ['color-palette', 'image-compressor', 'qr-generator', 'color-contrast-checker'],
    relatedGuides: ['color-contrast-basics'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['HEX', 'RGB', 'HSL'],
    outputTypes: ['HEX', 'RGB', 'HSL', 'Color preview'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Color Converter — HEX, RGB, HSL',
      description:
        'Convert colors between HEX, RGB and HSL with range validation, shorthand HEX support and a live preview. Copy any format. Runs locally in your browser.',
      intro:
        'Translate a color between the three formats used most in CSS and design tools. Enter HEX, RGB or HSL and get all equivalents with a preview, so you can paste the exact value you need.',
      howItWorks: [
        'Choose the input format: HEX, RGB or HSL.',
        'Enter the value. Ranges are validated instead of silently clamped.',
        'Copy any output format. The preview updates only when the value is valid.',
      ],
      faq: [
        {
          question: 'Does the converter accept three-digit HEX?',
          answer:
            'Yes. Shorthand such as #0af is expanded to #00AAFF. Six-digit HEX is displayed in uppercase for consistency. Eight-digit alpha HEX is not supported in this version.',
        },
        {
          question: 'Why do converted values differ by one?',
          answer:
            'HSL uses integer degrees and percentages while RGB uses integer channels, so conversions can round by one channel. Round-tripping RGB to HSL and back stays within ±1 per channel.',
        },
        {
          question: 'Are invalid values clamped?',
          answer:
            'No. Values outside 0–255 for RGB or 0–100 for HSL percentages produce an inline error rather than a silently altered color.',
        },
      ],
      limitations: [
        'No alpha channel support in this version.',
        'RGB and HSL values are displayed as integers.',
        'Conversion accuracy is within one channel value due to rounding.',
      ],
    },
  },
  {
    id: 'percentage-calculator',
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortDescription: 'Work out percentages, shares and percentage change.',
    category: 'calculators',
    keywords: [
      'percentage calculator',
      'percent of',
      'share percentage calculator',
      'percentage change',
      'percent increase',
    ],
    icon: 'percent',
    featured: true,
    popularity: 35,
    relatedToolIds: ['date-calculator', 'unit-converter', 'color-converter'],
    relatedGuides: ['share-percentage-calculator'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Numeric values'],
    outputTypes: ['Numeric result', 'Formula explanation'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Percentage Calculator – Share & Change',
      description:
        'Calculate X% of Y, the share percentage X is of Y, and percentage change between two values. Formulas shown, decimals supported.',
      intro:
        'Three percentage questions, answered with the formula visible: a percentage of a number, the share one number is of another, and the change from one value to another. Results are computed at full precision and rounded only for display.',
      howItWorks: [
        'Select the question you are answering.',
        'Enter the two values. Decimal points and negative numbers are accepted where the formula is meaningful.',
        'Read the result and formula, then copy the formatted number.',
      ],
      faq: [
        {
          question: 'How is percentage change calculated?',
          answer:
            'Change is (new − old) / |old| × 100. Going from 100 to 120 is +20%, and going from 120 to 100 is about −16.67%, because the starting value is the denominator.',
        },
        {
          question: 'What happens when the denominator is zero?',
          answer:
            'Division by zero is reported as undefined with an explanation. The tool does not display Infinity or a fabricated number.',
        },
        {
          question: 'How many decimals are shown?',
          answer:
            'Up to six decimal places, with trailing zeros removed. The underlying calculation keeps full floating-point precision; display rounding does not feed back into later calculations.',
        },
      ],
      limitations: [
        'Decimal dot is the supported input separator.',
        'Results are display-rounded to six decimals.',
        'Only the three documented percentage questions are supported.',
      ],
    },
  },
  {
    id: 'date-calculator',
    slug: 'date-calculator',
    name: 'Date Calculator',
    shortDescription: 'Find the difference between dates or add and subtract time.',
    category: 'calculators',
    keywords: ['date calculator', 'days between dates', 'add days to date', 'date difference'],
    icon: 'calendar',
    featured: true,
    popularity: 36,
    relatedToolIds: ['percentage-calculator', 'unit-converter', 'text-toolkit'],
    relatedGuides: ['unix-timestamps-explained'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Calendar dates', 'Duration amounts'],
    outputTypes: ['Day difference', 'Resulting date'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Date Calculator — Days & Dates',
      description:
        'Calculate the number of days between two dates or add and subtract days, weeks and months. Calendar-date math without timezone drift, with month-end clamping.',
      intro:
        'Answer two common date questions: how many days lie between two dates, and what date results from adding or subtracting a duration. Dates are treated as calendar dates, so daylight-saving changes cannot shift the answer.',
      howItWorks: [
        'Choose the Difference or Add/Subtract tab.',
        'Enter dates with the native date picker and, when adding, an amount and unit.',
        'Read the result with the inclusive/exclusive explanation, then copy it.',
      ],
      faq: [
        {
          question: 'Is the day difference inclusive or exclusive?',
          answer:
            'The primary result is the absolute number of days between the two dates, exclusive of the end date. A same-date comparison returns zero, and the direction is shown separately.',
        },
        {
          question: 'How are months added at the end of a month?',
          answer:
            'Month addition clamps to the last valid day. January 31 plus one month becomes the last day of February, and leap years are respected.',
        },
        {
          question: 'Why not use timezones?',
          answer:
            'These are calendar dates, not instants. Parsing the parts in UTC avoids daylight-saving shifts that can turn a one-day difference into 23 or 25 hours in local time.',
        },
      ],
      limitations: [
        'Date-only math; times of day are not supported.',
        'Month addition clamps to the last valid day of the target month.',
        'The supported range follows JavaScript Date limits (years 1–9999).',
      ],
    },
  },
  {
    id: 'unit-converter',
    slug: 'unit-converter',
    name: 'Unit Converter',
    shortDescription: 'Convert length, mass, temperature, area, volume, data and speed.',
    category: 'calculators',
    keywords: ['unit converter', 'length converter', 'temperature converter', 'kg to lb', 'mb to gb'],
    icon: 'ruler',
    featured: true,
    popularity: 37,
    relatedToolIds: ['percentage-calculator', 'date-calculator', 'image-compressor'],
    relatedGuides: [],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Numeric value', 'Unit pair'],
    outputTypes: ['Converted value', 'Conversion reference'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Unit Converter — Length, Mass & More',
      description:
        'Convert length, mass, temperature, area, volume, data and speed units with a tested table. Decimal and binary data units stay distinct.',
      intro:
        'A transparent converter built on an explicit factor table rather than an auto-parsed unit string. Temperature uses affine formulas, and decimal (kB) and binary (KiB) data units are kept distinct.',
      howItWorks: [
        'Choose a category such as length, mass or data storage.',
        'Enter a value and select the source and target units. Swap reverses them.',
        'Read the converted value and the formula reference used for the conversion.',
      ],
      faq: [
        {
          question: 'Is a kilobyte 1000 or 1024 bytes?',
          answer:
            'In this tool kB is 1000 bytes and KiB is 1024 bytes, matching SI and IEC naming. Both are listed separately so the result is never ambiguous.',
        },
        {
          question: 'How are temperatures converted?',
          answer:
            'Temperature is affine, not a simple ratio. Celsius to Fahrenheit is C × 9/5 + 32, and Kelvin uses C + 273.15. Values below absolute zero are rejected.',
        },
        {
          question: 'How precise is the output?',
          answer:
            'Conversion uses full floating-point precision and rounds only for display, with up to ten significant digits. Swap then convert returns the original value within floating-point tolerance.',
        },
      ],
      limitations: [
        'Seven categories with a fixed unit list.',
        'Temperature values below absolute zero are rejected.',
        'Currency and other live-rate conversions are out of scope.',
      ],
    },
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    name: 'Image Studio: Compress, Resize, Convert & Remove Background',
    shortDescription: 'Compress, resize, convert, remove plain backgrounds and batch-process images locally.',
    category: 'image',
    keywords: [
      'image studio',
      'image compressor',
      'compress jpg',
      'compress png',
      'reduce image size',
      'compress image to size',
      'image resizer',
      'resize image',
      'image converter',
      'png to jpg',
      'jpg to webp',
      'batch image compressor',
      'image batch zip',
      'remove background',
      'background remover',
      'transparent background',
    ],
    icon: 'compress',
    featured: true,
    popularity: 1,
    relatedToolIds: ['heic-to-jpg', 'exif-remover', 'image-to-base64', 'pdf-to-jpg'],
    relatedGuides: [
      'image-compression-basics',
      'image-formats-explained',
      'images-to-pdf-guide',
      'remove-exif-metadata',
      'compress-image-to-100kb',
      'remove-exif-iphone-android',
    ],
    relatedApps: ['batchlume'],
    localProcessing: true,
    offlineSupport: 'partial',
    inputTypes: ['JPG', 'PNG', 'WebP', 'HEIC', 'HEIF', 'Up to 20 files for batch'],
    outputTypes: ['Compressed image', 'Resized image', 'Converted JPG/PNG/WebP/AVIF', 'Transparent PNG/WebP', 'ZIP archive'],
    maxInputBytes: 20971520,
    reviewedAt: '2026-12-28',
    seo: {
      title: 'Image Studio: Compress, Resize & Convert',
      description:
        'Compress, resize, convert, batch or remove plain backgrounds from JPG, PNG, WebP, HEIC or HEIF images. 20 files to ZIP. No upload.',
      intro:
        'Compress, resize, convert and prepare images before uploading or sharing them. Use the quality slider or a target file size, resize with social presets or exact dimensions, save AVIF output when your browser supports it, strip EXIF by re-encoding, convert HEIC/HEIF photos to JPG locally, remove a plain connected background to transparent PNG or WebP/AVIF, or run the same pipeline over a batch and download a ZIP. Decoding and encoding happen in this browser tab.',
      howItWorks: [
        'Drop a JPG, PNG, WebP, HEIC or HEIF file into the dropzone, or add several files (up to 20 and 150 MiB total) for batch processing.',
        'Resize with presets or custom dimensions, choose the output format, adjust quality or target size, or turn on Remove solid background.',
        'Compare the original and processed result, then download the image or ZIP of results with safe filenames.',
      ],
      faq: [
        {
          question: 'Is my image uploaded?',
          answer:
            'No. The file is read with the browser File API, decoded to an image bitmap and re-encoded with canvas. No image bytes or filenames are transmitted anywhere.',
        },
        {
          question: 'Can I resize, convert and batch-process images here too?',
          answer:
            'Yes. This is the merged Image Studio: enable Resize for presets or exact dimensions, choose JPG, PNG, WebP or AVIF when supported as the output format, and drop several files to run the same pipeline in batch and download a ZIP. The legacy resizer, converter and batch-compressor URLs redirect here in the matching mode.',
        },
        {
          question: 'Why did my PNG get larger?',
          answer:
            'Canvas PNG encoding is not always more efficient than the original encoder. If the output is larger, the tool says so and lets you keep the original instead of presenting a worse file as an improvement.',
        },
        {
          question: 'Is metadata preserved?',
          answer:
            'No. Canvas re-encoding strips EXIF and other metadata, including location data. Pixel orientation follows the browser\'s decoded image.',
        },
        {
          question: 'How does target file size work?',
          answer:
            'It encodes the image up to eight times, narrowing the quality range each time, and keeps the highest quality that fits the target. If even 10% quality is too large, it says the target was not reached instead of claiming success. PNG uses lossless encoding, so target size is available for JPEG, WebP and AVIF (when supported) only.',
        },
        {
          question: 'How does background removal work?',
          answer:
            'It samples the corner pixels as a key colour and makes connected pixels within the chosen tolerance transparent. It is designed for logos, icons, mascots and plain product backdrops, not complex photo segmentation; enclosed pockets or hair may need manual cleanup. Choose PNG, WebP or AVIF to keep transparency.',
        },
        {
          question: 'Does background removal use AI?',
          answer:
            'No. It is a deterministic local colour-and-connectivity operation, which keeps the tool fast and fully offline. It cannot separate a subject from a busy or similar-coloured background with AI-level accuracy.',
        },
        {
          question: 'Which formats are supported?',
          answer:
            'Input accepts static JPG, PNG and WebP up to 20 MiB per file, plus HEIC/HEIF photos decoded locally to JPG before processing. Output supports JPEG, PNG and WebP, plus AVIF only when this browser confirms it can encode AVIF. SVG and animated images are rejected.',
        },
        {
          question: 'What happens when I reach the batch limit?',
          answer:
            'Image Studio keeps up to 20 files and 150 MiB per batch. When that limit is reached, the page offers Batchlume, the local Windows batch image studio, for recurring or larger jobs. You can still process fewer files here for free.',
        },
      ],
      limitations: [
        'Accepts JPG, PNG, WebP, HEIC or HEIF up to 20 MiB per file; batch mode supports up to 20 files and 150 MiB total.',
        'SVG and animated GIF are rejected in this version.',
        'HEIC/HEIF decoding adds a one-time local decoder download and converts the photo to JPG pixels first.',
        'AVIF output appears only where the browser supports encoding.',
        'Target size applies to JPEG, WebP and supported AVIF; PNG stays lossless.',
        'Canvas encoding strips metadata; transparent images converted to JPEG need a background color.',
        'Background removal is edge-connected colour keying for plain backdrops, not AI subject segmentation.',
      ],
    },
  },
  {
    id: 'word-counter',
    slug: 'word-counter',
    name: 'Word Counter & Character Counter',
    shortDescription: 'Count words, characters, sentences and reading time as you type.',
    category: 'text-data',
    keywords: ['word counter', 'character counter', 'word count', 'reading time', 'sentence counter'],
    icon: 'type',
    featured: true,
    popularity: 16,
    relatedToolIds: ['text-toolkit', 'text-diff', 'json-formatter', 'base64'],
    relatedGuides: [],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text', '.txt files'],
    outputTypes: ['Word and character counts', 'Reading time', 'Post-limit status', 'Top keywords'],
    maxInputBytes: 1024 * 1024,
    reviewedAt: '2026-12-28',
    seo: {
      title: 'Word Counter & Character Counter',
      description:
        'Count words, characters, sentences and reading time in English, Vietnamese, Japanese, Chinese and Thai locally. Post limits and keywords. No upload.',
      intro:
        'Paste text or load a .txt file to see words, characters, sentences, paragraphs, reading time and post-limit status instantly. Word counts use Intl.Segmenter, so Japanese, Chinese and Thai text without spaces is segmented into words rather than counted as one block. Counting happens in your browser, so drafts and client copy are never uploaded.',
      howItWorks: [
        'Paste or type text, or load a .txt file up to 1 MiB.',
        'Read the live counts and the post-limit bars for X, SMS, meta title and meta description, plus any custom limit you set.',
        'Copy a one-line summary of the counts. Use the top-keywords panel to spot accidental repetition.',
      ],
      faq: [
        {
          question: 'How are characters counted, including emoji?',
          answer:
            'Characters are counted as grapheme clusters with Intl.Segmenter where available, so a family emoji or a skin-tone modifier counts as one visible character. Without Intl.Segmenter the tool falls back to Unicode code points.',
        },
        {
          question: 'How are words counted for Vietnamese or CJK text?',
          answer:
            'Words use Intl.Segmenter word boundaries at every input size. Space-separated languages such as English and Vietnamese count naturally, and Chinese, Japanese and Thai text without spaces is segmented by the browser’s Unicode dictionary instead of counting as one block. Linguistic accuracy still depends on the browser’s ICU data.',
        },
        {
          question: 'Does a URL count as one word?',
          answer:
            'Yes. URLs are protected as a single token before word segmentation, so https://example.com counts as one word rather than several pieces.',
        },
        {
          question: 'What reading and speaking speeds are used?',
          answer:
            'Reading time uses 225 words per minute and speaking time uses 130 words per minute. They are estimates rounded to one decimal place, not measurements of a specific reader.',
        },
        {
          question: 'Are my drafts stored or sent anywhere?',
          answer:
            'No. The text stays in the page, and there is no upload, account, server-side processing or analytics property containing your text. Local preferences contain only theme and tool IDs.',
        },
      ],
      limitations: [
        'Maximum input is 1 MiB of text.',
        'Word segmentation depends on browser Intl.Segmenter support and its language data.',
        'Top keywords and longest word are skipped above 50,000 characters to keep counting responsive; word and character counts still cover the full text.',
        'Reading and speaking times are estimates.',
        'Top keywords exclude a short English stop-word list.',
      ],
    },
  },
  {
    id: 'url-encoder-decoder',
    slug: 'url-encoder-decoder',
    name: 'URL Encoder & Decoder',
    shortDescription: 'Encode or decode URLs and inspect query parameters safely.',
    category: 'developer',
    keywords: ['url encoder', 'url decoder', 'encodeuri', 'query string parser', 'percent encoding'],
    icon: 'link',
    featured: false,
    popularity: 25,
    relatedToolIds: ['base64', 'json-formatter', 'text-toolkit', 'qr-generator'],
    relatedGuides: ['url-encoding-explained'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text', 'URLs', 'Percent-encoded text'],
    outputTypes: ['Encoded text', 'Decoded text', 'Parsed URL parts'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'URL Encoder & Decoder',
      description:
        'Encode or decode URLs in component, full-URL or form mode. Inspect scheme, host, path and duplicate query parameters. Nothing leaves your browser.',
      intro:
        'Convert text to percent-encoded URLs and back, then break a URL into its scheme, host, path and query parameters. The tool handles Unicode, rejects malformed sequences and keeps duplicate query keys in order.',
      howItWorks: [
        'Choose Encode or Decode and select component, full-URL or form rules.',
        'Paste the value and run the conversion. Malformed percent sequences produce an error instead of a partial decode.',
        'Use the URL analyser to inspect and edit query parameters, then rebuild the URL.',
      ],
      faq: [
        {
          question: 'What is the difference between component and full URL encoding?',
          answer:
            'Component mode uses encodeURIComponent, which encodes reserved characters such as /, ?, & and =. Full URL mode uses encodeURI, which preserves the structural characters of a complete URL while encoding spaces and non-ASCII text.',
        },
        {
          question: 'When should I use form mode?',
          answer:
            'Form mode follows application/x-www-form-urlencoded rules: spaces become +. Use it for HTML form bodies and some legacy query-string APIs. Use component mode for a single query value.',
        },
        {
          question: 'Why is %E0%A4%A rejected?',
          answer:
            'A percent escape needs two hexadecimal digits. The final A is incomplete, so decoding would be ambiguous. The tool reports a malformed sequence rather than guessing a replacement character.',
        },
        {
          question: 'Are duplicate query parameters preserved?',
          answer:
            'Yes. The analyser lists every occurrence of a repeated key in order. Rebuilding the URL preserves that order, which matters for APIs that treat repeated keys as a list.',
        },
        {
          question: 'Is the URL sent anywhere?',
          answer:
            'No. Conversion and analysis happen in the page. The tool does not fetch the URL, follow redirects, store it or send it to analytics.',
        },
      ],
      limitations: [
        'Full URL mode still requires a valid absolute URL when analysed.',
        'The analyser does not fetch the URL or resolve redirects.',
        'Very large documents are not supported; this is a text utility.',
      ],
    },
  },
  {
    id: 'unix-timestamp-converter',
    slug: 'unix-timestamp-converter',
    name: 'Unix Timestamp Converter',
    shortDescription: 'Convert epoch seconds or milliseconds to dates and back across time zones.',
    category: 'developer',
    keywords: ['unix timestamp', 'epoch converter', 'timestamp to date', 'epoch milliseconds', 'time zone converter'],
    icon: 'clock',
    featured: false,
    popularity: 26,
    relatedToolIds: ['date-calculator', 'url-encoder-decoder', 'json-formatter', 'unit-converter'],
    relatedGuides: ['json-formatting-validation', 'unix-timestamps-explained'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Unix timestamp', 'Date and time'],
    outputTypes: ['ISO date', 'Zoned date', 'Epoch seconds/milliseconds', 'Calendar details'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Unix Timestamp Converter',
      description:
        'Convert Unix epoch seconds, milliseconds, microseconds or nanoseconds to readable dates in any time zone. Reverse conversion and calendar details included.',
      intro:
        'Turn a Unix timestamp into UTC, local and IANA-zone dates, or convert a wall-clock time back into epoch seconds and milliseconds. Unit detection, ISO week and relative time are shown without sending anything to a server.',
      howItWorks: [
        'Paste an epoch value and let auto-detect infer seconds, milliseconds, microseconds or nanoseconds.',
        'Pick an IANA time zone to see the exact zoned date, weekday, day of year and ISO week.',
        'Use the reverse panel to convert a wall-clock date/time back to epoch seconds and milliseconds.',
      ],
      faq: [
        {
          question: 'How does unit auto-detection work?',
          answer:
            'It uses the number of digits: 10 digits are treated as seconds, 13 as milliseconds, 16 as microseconds and 19 as nanoseconds. You can override the unit explicitly when a value is ambiguous.',
        },
        {
          question: 'Does the converter use my local time zone?',
          answer:
            'It shows the browser local time and also lets you choose any IANA zone supported by Intl. The canonical output is the UTC ISO string, so daylight-saving changes do not alter the instant.',
        },
        {
          question: 'What happens for negative timestamps?',
          answer:
            'Negative values represent dates before 1970 and are supported, for example -1 becomes 1969-12-31T23:59:59Z.',
        },
        {
          question: 'Can I convert a date in another time zone?',
          answer:
            'Yes. The reverse panel treats the entered wall-clock time as belonging to the selected IANA zone and resolves it to an instant, including daylight-saving rules for that date.',
        },
        {
          question: 'Is the timestamp stored or sent anywhere?',
          answer:
            'No. Conversion is local and the value is not written to storage, the URL or analytics. It is not an authentication timestamp and is not checked against any server clock.',
        },
      ],
      limitations: [
        'Years must be between 1 and 9999.',
        'Microsecond and nanosecond values are converted with JavaScript millisecond precision.',
        'The reverse panel uses the browser Intl time-zone database.',
      ],
    },
  },
  {
    id: 'hash-generator',
    slug: 'hash-generator',
    name: 'Hash Generator',
    shortDescription: 'Generate SHA-1, SHA-256, SHA-384, SHA-512 and legacy MD5 hashes.',
    category: 'developer',
    keywords: ['hash generator', 'sha256', 'sha1', 'md5', 'hmac', 'checksum'],
    icon: 'shield',
    featured: false,
    popularity: 27,
    relatedToolIds: ['password-generator', 'base64', 'uuid-generator', 'url-encoder-decoder'],
    relatedGuides: ['hash-functions-explained', 'password-length'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Text', 'Files up to 100 MiB'],
    outputTypes: ['Hex hash', 'HMAC signature', 'Match result'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Hash Generator — SHA & MD5',
      description:
        'Generate SHA-1, SHA-256, SHA-384, SHA-512 and legacy MD5 hashes for text or files. HMAC and hash comparison run locally in your browser.',
      intro:
        'Create a checksum or HMAC for text and files with Web Crypto, plus legacy MD5 for compatibility. The input and key stay in the page; you can copy the digest or compare it with a known value.',
      howItWorks: [
        'Choose an algorithm and paste text or select a file.',
        'Enable HMAC and enter a key if you need a keyed signature.',
        'Generate the hash, copy it, or paste an expected digest to compare.',
      ],
      faq: [
        {
          question: 'Which algorithms are available?',
          answer:
            'SHA-1, SHA-256, SHA-384 and SHA-512 use the browser Web Crypto API. MD5 is provided for legacy checksums only and is clearly marked as unsuitable for security.',
        },
        {
          question: 'Is HMAC available for every algorithm?',
          answer:
            'HMAC is available for the SHA family through Web Crypto. MD5 HMAC is not exposed because the MD5 implementation is a compatibility checksum, not a security primitive.',
        },
        {
          question: 'How large a file can I hash?',
          answer:
            'Files up to 100 MiB are accepted and read in the browser. Larger files should use a native tool or a streaming hash utility. No file is uploaded.',
        },
        {
          question: 'Can I verify a download checksum?',
          answer:
            'Yes. Hash the downloaded file with the same algorithm the publisher used, then paste the published digest into the compare field. Matching hex is reported, but the comparison is not a signature verification.',
        },
        {
          question: 'Is the hash or HMAC key stored?',
          answer:
            'No. Text, files and keys are processed in memory and are not written to localStorage, the URL or analytics. Clearing the page discards them.',
        },
      ],
      limitations: [
        'MD5 and SHA-1 are legacy and not collision-resistant.',
        'HMAC is limited to SHA algorithms.',
        'Files above 100 MiB are rejected.',
        'This is a checksum tool, not a password hashing or key-derivation tool.',
      ],
    },
  },
  {
    id: 'jwt-decoder',
    slug: 'jwt-decoder',
    name: 'JWT Decoder',
    shortDescription: 'Decode JWT header and payload, inspect claims and optionally verify signatures.',
    category: 'developer',
    keywords: ['jwt decoder', 'json web token', 'verify jwt', 'jwt claims', 'hs256 rs256'],
    icon: 'key',
    featured: false,
    popularity: 28,
    relatedToolIds: ['hash-generator', 'base64', 'json-formatter', 'url-encoder-decoder'],
    relatedGuides: ['jwt-structure-common-mistakes'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['JWT string', 'HMAC secret', 'PEM public key'],
    outputTypes: ['Decoded header/payload', 'Claim table', 'Signature status'],
    reviewedAt: '2026-12-03',
    seo: {
      title: 'JWT Decoder — Inspect Tokens Locally',
      description:
        'Decode JWT headers and payloads, read exp/nbf/iat claims, and optionally verify HS256 or RS256 signatures. Tokens are never stored or uploaded.',
      intro:
        'Inspect a JSON Web Token without sending it to a server. The decoder shows the header, payload and time claims, warns about alg=none, and can verify HS256 or RS256 signatures against a key you supply.',
      howItWorks: [
        'Paste the token or load the sample and select Decode.',
        'Review the header, payload and claim status table; expired and not-yet-valid times are labelled.',
        'Optionally paste an HMAC secret or RSA public key and verify the signature.',
      ],
      faq: [
        {
          question: 'Does decoding verify the token?',
          answer:
            'No. Decoding only base64url-decodes the header and payload. Signature verification is a separate action and uses the secret or public key you provide. A decoded token is untrusted data.',
        },
        {
          question: 'Which verification algorithms are supported?',
          answer:
            'HS256/384/512 with an HMAC secret and RS256 with a PEM public key. The UI verifies with the method you select; it does not silently trust the alg header.',
        },
        {
          question: 'Why is an expired token still decoded?',
          answer:
            'Decoding and claim inspection are separate from validity. The claim table marks exp as expired so you can diagnose a rejected request without assuming the parser failed.',
        },
        {
          question: 'Is it safe to paste a production token?',
          answer:
            'The token stays in the page and is not stored or transmitted, but any browser extension with page access could read it. For high-value production secrets, use a trusted local tool or rotate the token afterwards.',
        },
        {
          question: 'What does alg=none mean?',
          answer:
            'It declares an unsigned token. Such a token cannot be trusted for authentication. The decoder shows a warning and never treats it as verified.',
        },
      ],
      limitations: [
        'Only HS256/384/512 and RS256 verification are implemented.',
        'JWKS discovery and automatic key fetching are not supported.',
        'The tool does not validate issuer, audience or business claims for you.',
        'Token values are not stored, logged or sent to analytics.',
      ],
    },
  },
  {
    id: 'json-to-csv',
    slug: 'json-to-csv',
    name: 'JSON to CSV Converter',
    shortDescription: 'Turn an array of JSON objects into a spreadsheet-ready CSV.',
    category: 'text-data',
    keywords: ['json to csv', 'convert json to csv', 'flatten json', 'csv export', 'spreadsheet'],
    icon: 'grid',
    featured: false,
    popularity: 9,
    relatedToolIds: ['csv-to-json', 'json-formatter', 'text-toolkit', 'word-counter'],
    relatedGuides: ['json-formatting-validation', 'csv-vs-json'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['JSON array', 'Single JSON object', 'JSON file'],
    outputTypes: ['CSV', 'UTF-8 BOM option'],
    reviewedAt: '2026-12-03',
    seo: {
      title: 'JSON to CSV Converter',
      description:
        'Convert a JSON array to CSV with union headers, nested-object flattening, RFC 4180 quoting, delimiter choice and optional Excel BOM. Runs locally.',
      intro:
        'Turn API output or a JSON export into a CSV file that opens cleanly in Excel, Numbers or Google Sheets. Nested objects can be flattened, arrays joined, and cells quoted according to RFC 4180.',
      howItWorks: [
        'Paste an array of JSON objects, or a single object to convert as one row.',
        'Choose a delimiter, line endings, flattening depth and array handling.',
        'Convert, review the row and column count, then copy or download the CSV.',
      ],
      faq: [
        {
          question: 'How are columns chosen?',
          answer:
            'The header is the union of all keys in first-seen order. Rows that do not contain a key leave that cell empty, so heterogeneous objects remain aligned.',
        },
        {
          question: 'How are nested objects represented?',
          answer:
            'By default nested objects are flattened with dot paths such as user.address.city up to the chosen depth. Deeper objects are serialized as JSON in a single cell.',
        },
        {
          question: 'Why does Excel show Vietnamese text incorrectly?',
          answer:
            'Excel may assume the system code page for a plain CSV. Enable the UTF-8 BOM option to make Excel detect UTF-8, and keep the comma or semicolon delimiter that matches your locale.',
        },
        {
          question: 'What does formula protection do?',
          answer:
            'Cells beginning with =, +, - or @ can be interpreted as formulas by spreadsheet apps. Protection prefixes them with an apostrophe so they display as text. It is off by default.',
        },
        {
          question: 'Is the JSON uploaded?',
          answer:
            'No. Parsing and CSV generation happen in this page. The tool does not fetch, store or transmit your data.',
        },
      ],
      limitations: [
        'Input must be a JSON object or an array of objects.',
        'Flattening depth is capped at 10 levels.',
        'Dates remain strings; no timezone conversion is attempted.',
      ],
    },
  },
  {
    id: 'csv-to-json',
    slug: 'csv-to-json',
    name: 'CSV to JSON Converter',
    shortDescription: 'Parse CSV with quoted cells and export clean JSON.',
    category: 'text-data',
    keywords: ['csv to json', 'convert csv to json', 'csv parser', 'spreadsheet to json'],
    icon: 'braces',
    featured: false,
    popularity: 8,
    relatedToolIds: ['csv-cleaner', 'json-to-csv', 'json-formatter', 'text-toolkit'],
    relatedGuides: ['json-formatting-validation', 'csv-vs-json'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['CSV text', '.csv data'],
    outputTypes: ['JSON array of objects', 'JSON array of arrays'],
    maxInputBytes: 5242880,
    reviewedAt: '2026-12-28',
    seo: {
      title: 'CSV to JSON Converter',
      description:
        'Parse CSV into JSON with automatic delimiter detection, quoted multiline cells, header mode and optional number/boolean inference. Nothing is uploaded.',
      intro:
        'Convert spreadsheet or export CSV into JSON for an API, fixture or script. Quoted commas, embedded newlines and duplicate whitespace are handled, and you can keep everything as strings or infer simple types.',
      howItWorks: [
        'Paste CSV or load a .csv file up to 5 MiB.',
        'Choose automatic or explicit delimiter, header mode and type inference.',
        'Convert and review the JSON, then copy or download it.',
      ],
      faq: [
        {
          question: 'Does it handle commas inside quotes?',
          answer:
            'Yes. Cells wrapped in double quotes may contain the delimiter, doubled quotes and line breaks. The parser follows RFC 4180 behaviour rather than splitting on every comma.',
        },
        {
          question: 'How is the delimiter detected?',
          answer:
            'The first non-empty line is scanned for comma, semicolon, tab and pipe counts. The delimiter with the highest count wins; you can override it if a cell contains misleading punctuation.',
        },
        {
          question: 'Should I enable type inference?',
          answer:
            'It is off by default because leading zeros, IDs and phone numbers must remain strings. Enable it only when you want numeric, boolean and null values in the resulting JSON.',
        },
        {
          question: 'What happens to duplicate or empty headers?',
          answer:
            'Empty header names are rejected with an error. Duplicate names overwrite earlier values in the object; rename duplicates in the CSV first if both columns matter.',
        },
        {
          question: 'Is my spreadsheet uploaded?',
          answer:
            'No. Parsing and JSON generation happen in the browser. No cell values, filenames or outputs are sent to analytics or a server.',
        },
      ],
      limitations: [
        'CSV input is limited to 5 MiB.',
        'Duplicate header names resolve to the last column.',
        'The parser supports RFC 4180 quoting, not arbitrary Excel formulas.',
      ],
    },
  },
  {
    id: 'case-converter',
    slug: 'case-converter',
    name: 'Case Converter',
    shortDescription: 'Convert text to uppercase, lowercase, title case or sentence case.',
    category: 'text-data',
    keywords: ['case converter', 'uppercase converter', 'lowercase converter', 'title case', 'sentence case'],
    icon: 'type',
    featured: false,
    popularity: 20,
    relatedToolIds: ['text-toolkit', 'word-counter', 'remove-extra-spaces', 'text-diff'],
    relatedGuides: [],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text'],
    outputTypes: ['Transformed text'],
    reviewedAt: '2026-12-03',
    seo: {
      title: 'Case Converter — Upper, Lower, Title',
      description:
        'Convert text to UPPERCASE, lowercase, Title Case or Sentence case in your browser. Unicode-aware and instant, with copy and download. No upload.',
      intro:
        'Change the capitalization of a paragraph, list or heading without retyping it. Four case modes use Unicode-aware conversion, and nothing you paste leaves the page.',
      howItWorks: [
        'Paste or type the text you want to change.',
        'Choose UPPERCASE, lowercase, Title Case or Sentence case.',
        'Copy the result or download it as a text file.',
      ],
      faq: [
        {
          question: 'Is title case linguistically accurate?',
          answer:
            'No. It uses simple word-boundary logic: the first letter of each whitespace-separated word is capitalized and the rest is lowercased. It does not special-case small words or hyphenated names.',
        },
        {
          question: 'Does it preserve Vietnamese accents?',
          answer:
            'Yes. JavaScript Unicode case mapping is used, so Vietnamese diacritics and most accented characters keep their marks. Some locale-specific mappings may differ from a word processor.',
        },
        {
          question: 'What is sentence case?',
          answer:
            'Sentence case lowercases the text, then uppercases the first letter after a sentence ending or a new line. Abbreviations and proper nouns are not detected.',
        },
        {
          question: 'Will emoji or CJK text break?',
          answer:
            'No. Characters without case are left unchanged, and emoji are preserved as-is. Case conversion only affects characters that have upper/lower mappings.',
        },
        {
          question: 'Is the text uploaded?',
          answer: 'No. The conversion runs locally and the text is not stored, logged or sent to analytics.',
        },
      ],
      limitations: [
        'Title and sentence case use simple rules, not natural-language parsing.',
        'Locale-specific casing such as Turkish dotted I is not selectable.',
        'Maximum input is 1 MiB of text.',
      ],
    },
  },
  {
    id: 'remove-duplicate-lines',
    slug: 'remove-duplicate-lines',
    name: 'Remove Duplicate Lines',
    shortDescription: 'Remove repeated lines while keeping the first occurrence and original order.',
    category: 'text-data',
    keywords: ['remove duplicate lines', 'dedupe lines', 'unique lines', 'delete repeats'],
    icon: 'diff',
    featured: false,
    popularity: 21,
    relatedToolIds: ['text-toolkit', 'sort-lines', 'word-counter', 'text-diff'],
    relatedGuides: [],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text lines'],
    outputTypes: ['Deduplicated text'],
    reviewedAt: '2026-12-03',
    seo: {
      title: 'Remove Duplicate Lines',
      description:
        'Remove duplicate lines from a list while preserving the first occurrence and original order. Optional trim-before-compare. Local and instant.',
      intro:
        'Clean a list, keyword export or log excerpt by removing repeated lines. The first occurrence is kept, the original order is preserved, and comparison happens in your browser.',
      howItWorks: [
        'Paste the list into the input.',
        'Choose Remove duplicates, or Dedupe after trimming to ignore leading/trailing spaces.',
        'Copy the cleaned list or download it as a text file.',
      ],
      faq: [
        {
          question: 'Which duplicate is kept?',
          answer:
            'The first occurrence is kept and later identical lines are removed. The relative order of the remaining lines does not change.',
        },
        {
          question: 'Is comparison case-sensitive?',
          answer:
            'Yes. “Apple” and “apple” are different lines. Normalize case first with the Text Toolkit or case converter if they should be treated as the same.',
        },
        {
          question: 'What does trim-before-compare do?',
          answer:
            'It removes leading and trailing spaces only for comparison, so “item” and “ item ” count as duplicates. The kept line is still the first original line.',
        },
        {
          question: 'Can it deduplicate very large lists?',
          answer:
            'The tool accepts up to 1 MiB of text and uses a Set for exact comparisons, so it stays fast for typical keyword and log lists. Huge datasets belong in a command-line tool.',
        },
        {
          question: 'Is my list uploaded?',
          answer: 'No. Deduplication is local and no lines are stored or transmitted.',
        },
      ],
      limitations: [
        'Exact line comparison only; use trim mode to ignore edge whitespace.',
        'Line endings are normalized to LF.',
        'Maximum input is 1 MiB.',
      ],
    },
  },
  {
    id: 'sort-lines',
    slug: 'sort-lines',
    name: 'Sort Lines Online',
    shortDescription: 'Sort lines alphabetically by Unicode code point or English locale.',
    category: 'text-data',
    keywords: ['sort lines', 'alphabetize list', 'line sorter', 'sort text alphabetically'],
    icon: 'diff',
    featured: false,
    popularity: 22,
    relatedToolIds: ['text-toolkit', 'remove-duplicate-lines', 'word-counter', 'text-diff'],
    relatedGuides: [],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text lines'],
    outputTypes: ['Sorted text'],
    reviewedAt: '2026-12-03',
    seo: {
      title: 'Sort Lines Alphabetically – Free Online Tool',
      description:
        'Sort lines alphabetically by Unicode code point or English locale. Stable, deterministic and local, with copy and download. No upload or account.',
      intro:
        'Alphabetize a list, bibliography or keyword set in one step. Choose deterministic code-point order or locale-aware English comparison, then copy or download the sorted result.',
      howItWorks: [
        'Paste one item per line.',
        'Choose code-point sorting or English locale sorting.',
        'Review the order, then copy or download the result.',
      ],
      faq: [
        {
          question: 'What is code-point sorting?',
          answer:
            'Lines are compared by JavaScript string order, which follows Unicode code points. It is deterministic and language-independent but puts uppercase letters before lowercase and does not treat accents as variants.',
        },
        {
          question: 'What does English locale sorting change?',
          answer:
            'It uses Intl.Collator("en"), which orders accented letters near their base letters and handles language-aware comparisons. Results can differ from code-point order.',
        },
        {
          question: 'Is the sort stable for equal lines?',
          answer:
            'Modern JavaScript engines use a stable sort, so identical lines remain in their original relative order.',
        },
        {
          question: 'Does it remove duplicates?',
          answer: 'No. Use the Remove Duplicate Lines tool after sorting if you also need a unique list.',
        },
        {
          question: 'Is the text uploaded?',
          answer: 'No. Sorting runs in the page and nothing is stored or transmitted.',
        },
      ],
      limitations: [
        'Line endings are normalized to LF.',
        'Only code-point and English locale ordering are offered.',
        'Maximum input is 1 MiB.',
      ],
    },
  },
  {
    id: 'remove-extra-spaces',
    slug: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    shortDescription: 'Collapse repeated spaces and trim whitespace at line edges.',
    category: 'text-data',
    keywords: ['remove extra spaces', 'collapse spaces', 'trim whitespace', 'clean text spacing'],
    icon: 'type',
    featured: false,
    popularity: 23,
    relatedToolIds: ['text-toolkit', 'case-converter', 'word-counter', 'text-diff'],
    relatedGuides: [],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text'],
    outputTypes: ['Cleaned text'],
    reviewedAt: '2026-12-03',
    seo: {
      title: 'Remove Extra Spaces',
      description:
        'Collapse repeated spaces and tabs and trim whitespace from line edges. Clean pasted text locally with copy and download. No upload required.',
      intro:
        'Fix text pasted from PDFs, emails and spreadsheets by collapsing runs of spaces and tabs and removing leading/trailing whitespace on each line. Everything stays in the browser.',
      howItWorks: [
        'Paste the text that contains extra spacing.',
        'Choose Collapse spaces or Trim line edges.',
        'Copy or download the cleaned text.',
      ],
      faq: [
        {
          question: 'Does collapsing spaces affect line breaks?',
          answer:
            'No. Spaces and tabs within each line are collapsed to one space, but line breaks are preserved. Blank lines remain unless you remove them separately.',
        },
        {
          question: 'What is the difference between collapse and trim?',
          answer:
            'Collapse reduces repeated spaces and tabs anywhere in a line. Trim removes only leading and trailing whitespace, leaving interior spacing untouched.',
        },
        {
          question: 'Are non-breaking spaces removed?',
          answer:
            'The collapse operation targets regular spaces and tabs. Non-breaking spaces are preserved to avoid breaking intentional formatting; replace them explicitly if needed.',
        },
        {
          question: 'Can I clean code with this?',
          answer:
            'Be careful. Collapsing spaces can destroy indentation and string literals. Use it on prose or plain lists, not source code.',
        },
        {
          question: 'Is the text uploaded?',
          answer: 'No. Cleaning is local; no text is stored or sent anywhere.',
        },
      ],
      limitations: [
        'Collapsing spaces is not safe for code indentation.',
        'Line endings are normalized to LF.',
        'Maximum input is 1 MiB.',
      ],
    },
  },
  {
    id: 'jpg-to-pdf',
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF Converter',
    shortDescription: 'Combine JPG, PNG and WebP images into a single PDF.',
    category: 'pdf',
    keywords: ['jpg to pdf', 'png to pdf', 'images to pdf', 'photo to pdf', 'create pdf'],
    icon: 'file-text',
    featured: false,
    popularity: 11,
    relatedToolIds: ['pdf-workspace', 'merge-pdf', 'pdf-to-jpg', 'image-compressor'],
    relatedGuides: ['image-formats-explained', 'images-to-pdf-guide', 'split-merge-pdf-guide', 'organize-pdf-guide'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['JPG', 'PNG', 'WebP', 'Up to 50 images'],
    outputTypes: ['PDF'],
    maxInputBytes: 157286400,
    reviewedAt: '2026-12-03',
    seo: {
      title: 'JPG to PDF Converter',
      description:
        'Combine JPG, PNG and WebP images into one PDF. Choose A4, Letter or fit-to-image, margins, orientation and contain/cover. Nothing is uploaded.',
      intro:
        'Turn photos, screenshots or scanned pages into a single PDF without an office suite. Reorder and rotate images, choose a page size and margin, then download the finished PDF.',
      howItWorks: [
        'Add up to 50 JPG, PNG or WebP images (150 MiB total).',
        'Reorder or rotate images and choose page size, orientation, margin and fit.',
        'Create the PDF, review the page count, then download it.',
      ],
      faq: [
        {
          question: 'Are my images uploaded?',
          answer:
            'No. Images are decoded and re-encoded in the browser and assembled with pdf-lib. The PDF is created as a local Blob; no file or filename is transmitted.',
        },
        {
          question: 'What happens to transparency?',
          answer:
            'Images are embedded as JPEG, which has no alpha channel. Transparent areas are flattened onto a white background so they do not turn black.',
        },
        {
          question: 'Can I choose the paper size?',
          answer:
            'Yes: A4, US Letter or fit-to-image. Auto orientation chooses portrait or landscape from the image shape, and margins can be none, small or large.',
        },
        {
          question: 'Does contain or cover crop my image?',
          answer:
            'Contain fits the entire image inside the page and may leave margins. Cover fills the page and crops overflow. Choose fit-to-image with no margin if nothing may be cropped.',
        },
        {
          question: 'Is metadata preserved?',
          answer:
            'No. Re-encoding strips EXIF and GPS metadata. The visual result follows the browser-decoded orientation and any rotation you apply.',
        },
      ],
      limitations: [
        'Maximum 50 images and 150 MiB total.',
        'SVG and animated images are rejected.',
        'All images are flattened to JPEG; metadata is removed.',
        'Password protection and PDF/A are not supported.',
      ],
    },
  },
  {
    id: 'merge-pdf',
    slug: 'merge-pdf',
    name: 'Merge PDF Files',
    shortDescription: 'Combine multiple PDFs in a chosen order, locally.',
    category: 'pdf',
    keywords: ['merge pdf', 'combine pdf', 'join pdf files', 'pdf merger'],
    icon: 'layers',
    featured: false,
    popularity: 5,
    relatedToolIds: ['pdf-workspace', 'split-pdf', 'organize-pdf', 'jpg-to-pdf'],
    relatedGuides: ['images-to-pdf-guide', 'split-merge-pdf-guide', 'organize-pdf-guide'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['PDF files', 'Up to 20 files'],
    outputTypes: ['Merged PDF'],
    maxInputBytes: 104857600,
    reviewedAt: '2026-12-03',
    seo: {
      title: 'Merge PDF Files – Free & Local',
      description:
        'Merge up to 20 PDFs into one file in the order you choose. For reordering pages or combining with edits, use PDF Workspace. Local processing.',
      intro:
        'Combine contracts, scans or exported pages into a single PDF without uploading them. Reorder the file list, merge, and download the result; encrypted or corrupt PDFs are reported instead of silently skipped. If the same job also needs pages rotated, moved or removed, use PDF Workspace instead.',
      howItWorks: [
        'Add two or more PDFs (maximum 20 files, 100 MiB total).',
        'Use Up/Down to set the merge order.',
        'Merge and download the combined PDF.',
      ],
      faq: [
        {
          question: 'Are my PDFs uploaded?',
          answer:
            'No. pdf-lib loads and copies pages in the browser. Files are never transmitted to a server, and no filenames are sent to analytics.',
        },
        {
          question: 'Can it open password-protected PDFs?',
          answer:
            'No. Encrypted files are rejected with a clear message. Remove the password in a trusted PDF application first, then merge the unlocked copy.',
        },
        {
          question: 'Is the page order preserved?',
          answer:
            'Yes. Files are merged in the displayed list order, and pages inside each PDF keep their original order. Use Up/Down before merging to change the order.',
        },
        {
          question: 'What happens to bookmarks and forms?',
          answer:
            'Pages are copied into a new document. Interactive forms, bookmarks and document-level metadata may not survive; visual page content is preserved.',
        },
        {
          question: 'What is the file limit?',
          answer: 'Up to 20 PDFs and 100 MiB combined. Very large documents may be slow on low-memory devices.',
        },
        {
          question: 'When should I use Merge PDF instead of PDF Workspace?',
          answer:
            'Use Merge PDF when you only need to join PDFs in a chosen file order and keep every page. Use PDF Workspace when you also need to reorder, rotate, delete or untick individual pages from the combined result in one session. Split PDF is focused on extracting one page range, and Organize PDF on rearranging one file.',
        },
      ],
      limitations: [
        'Password-protected and corrupt PDFs are rejected.',
        'Forms, bookmarks and document metadata may not be preserved.',
        'Maximum 20 files and 100 MiB total.',
      ],
    },
  },
  {
    id: 'split-pdf',
    slug: 'split-pdf',
    name: 'Split PDF & Extract Pages',
    shortDescription: 'Extract selected pages or ranges from a PDF locally.',
    category: 'pdf',
    keywords: ['split pdf', 'extract pdf pages', 'pdf page range', 'separate pdf pages', 'pdf splitter'],
    icon: 'layers',
    featured: false,
    popularity: 6,
    relatedToolIds: ['pdf-workspace', 'merge-pdf', 'organize-pdf', 'pdf-to-jpg'],
    relatedGuides: ['split-merge-pdf-guide'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['PDF', 'Page ranges'],
    outputTypes: ['New PDF'],
    maxInputBytes: 104857600,
    reviewedAt: '2026-12-07',
    seo: {
      title: 'Split PDF – Extract Pages Free',
      description:
        'Extract selected pages or ranges from a PDF and download a new file. Page order is preserved; encrypted or corrupt PDFs are rejected locally.',
      intro:
        'Keep only the pages you need from a long PDF. Enter ranges such as 1-3,5 and the browser copies those pages into a new document without uploading the original.',
      howItWorks: [
        'Choose a PDF up to 100 MiB.',
        'Enter the pages to keep, for example 1-3,5,8-10.',
        'Extract and download the new PDF.',
      ],
      faq: [
        {
          question: 'What range syntax is supported?',
          answer:
            'Comma-separated page numbers and inclusive ranges: 1,3,5 or 1-3,5,8-10. Pages are written in the order you enter, so 5,1 puts page 5 first.',
        },
        {
          question: 'When should I use Split PDF instead of PDF Workspace or Organize PDF?',
          answer:
            'Use Split PDF when you know the page numbers or ranges to extract from one PDF. Use Organize PDF when you want to visually rotate, move or delete pages, and PDF Workspace when you need to combine multiple PDFs and then select or rearrange pages in the same session.',
        },
        {
          question: 'Can I split every page into a separate file?',
          answer:
            'This version extracts one custom selection into one PDF. For separate files, repeat with one page per run until multi-file ZIP export is added.',
        },
        {
          question: 'Are password-protected PDFs supported?',
          answer:
            'No. Encrypted files are rejected with a clear message. Remove the password in a trusted PDF application, then extract from the unlocked copy.',
        },
        {
          question: 'What is lost?',
          answer:
            'Copied pages keep their visual content. Bookmarks, interactive forms and document-level metadata may not survive because a new PDF is created.',
        },
        {
          question: 'Is the PDF uploaded?',
          answer: 'No. pdf-lib loads and copies the pages in this tab. No file, filename or page text is transmitted.',
        },
      ],
      limitations: [
        'One output PDF per run; no ZIP of separate files yet.',
        'Password-protected and corrupt PDFs are rejected.',
        'Forms, bookmarks and some metadata may not be preserved.',
      ],
    },
  },
  {
    id: 'color-contrast-checker',
    slug: 'color-contrast-checker',
    name: 'Color Contrast Checker',
    shortDescription: 'Check WCAG contrast ratios for text and background colours.',
    category: 'design',
    keywords: ['color contrast checker', 'wcag contrast', 'contrast ratio', 'accessible colors', 'a11y checker'],
    icon: 'palette',
    featured: false,
    popularity: 32,
    relatedToolIds: ['color-palette', 'color-converter', 'image-compressor', 'text-diff'],
    relatedGuides: ['color-contrast-basics'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Foreground colour', 'Background colour'],
    outputTypes: ['Contrast ratio', 'AA/AAA result'],
    reviewedAt: '2026-12-07',
    seo: {
      title: 'Color Contrast Checker (WCAG)',
      description:
        'Check the contrast ratio between text and background colours against WCAG 2.2 AA and AAA, with a live preview and best-text suggestion.',
      intro:
        'Test a text colour against a background before shipping a design. The tool calculates the WCAG relative-luminance ratio, shows normal and large-text results, and suggests black or white when a combination fails.',
      howItWorks: [
        'Choose or paste the text and background colours.',
        'Review the ratio and AA/AAA results for normal and large text.',
        'Use Best text colour or swap the colours to fix a failing pair.',
      ],
      faq: [
        {
          question: 'What ratio do I need?',
          answer:
            'WCAG 2.2 AA requires 4.5:1 for normal text and 3:1 for large text and UI components. AAA raises those to 7:1 and 4.5:1. Large text is at least 24px regular or 18.66px bold.',
        },
        {
          question: 'Does it check APCA or WCAG 3?',
          answer:
            'No. It uses the WCAG 2.x relative-luminance formula, which is what current accessibility audits use. APCA is a separate draft model with different thresholds.',
        },
        {
          question: 'Why does my colour picker value change?',
          answer:
            'Values are normalised to six-digit uppercase hex. The picker and text field stay in sync, and a three-digit value is expanded.',
        },
        {
          question: 'Does it support transparency?',
          answer:
            'No. Alpha hex values are rejected because the effective background may be a stack of layers. Composite the final colours first, then test them.',
        },
        {
          question: 'Are the colours uploaded?',
          answer: 'No. The calculation is local and nothing is stored or transmitted.',
        },
      ],
      limitations: [
        'WCAG 2.x formula only; no APCA.',
        'Eight-digit alpha hex is not supported.',
        'Gradients and images require a representative solid colour.',
      ],
    },
  },
  {
    id: 'image-to-base64',
    slug: 'image-to-base64',
    name: 'Image to Base64 Converter',
    shortDescription: 'Turn an image into a Base64 data URL, CSS or HTML snippet.',
    category: 'developer',
    keywords: ['image to base64', 'base64 image', 'data url', 'png to base64', 'svg to base64'],
    icon: 'binary',
    featured: false,
    popularity: 19,
    relatedToolIds: ['base64', 'image-compressor', 'json-formatter'],
    relatedGuides: ['base64-explained'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['PNG', 'JPEG', 'WebP', 'GIF', 'SVG', 'Up to 8 MiB'],
    outputTypes: ['Data URL', 'Raw Base64', 'CSS', 'HTML'],
    maxInputBytes: 8388608,
    reviewedAt: '2026-12-07',
    seo: {
      title: 'Image to Base64 Converter',
      description:
        'Convert PNG, JPEG, WebP, GIF or SVG to a Base64 data URL, CSS background or HTML img tag. Runs in your browser; no upload.',
      intro:
        'Embed a small icon or image directly in HTML, CSS or JSON without a separate file request. The tool reads the file locally, preserves its MIME type and produces a copy-ready data URL.',
      howItWorks: [
        'Choose an image up to 8 MiB.',
        'Pick a data URL, raw Base64, CSS or HTML output.',
        'Copy the snippet or download it as a text file.',
      ],
      faq: [
        {
          question: 'How much larger does Base64 make a file?',
          answer:
            'Base64 encodes three bytes as four characters, so the text is about 33% larger than the binary file. HTTP compression can reduce that overhead for text responses.',
        },
        {
          question: 'When should I embed an image?',
          answer:
            'Small icons, logos and one-off images can benefit from removing a request. Large photos should stay as files so the browser can cache and decode them efficiently.',
        },
        {
          question: 'Does it support SVG?',
          answer:
            'Yes, SVG is read as UTF-8 bytes and encoded with its image/svg+xml MIME type. Scripts inside an untrusted SVG are a separate security concern; sanitise third-party SVGs before using them.',
        },
        {
          question: 'Is the image uploaded?',
          answer: 'No. The file is read with the File API and converted in this tab. Nothing is stored or transmitted.',
        },
        {
          question: 'Why is my output cut off?',
          answer:
            'The input is capped at 8 MiB to keep the page responsive. Resize or compress the image first, then convert the smaller file.',
        },
      ],
      limitations: [
        'Maximum input is 8 MiB.',
        'Animated GIFs are embedded as-is; animation support depends on the browser.',
        'No automatic image optimisation or resizing.',
      ],
    },
  },
  {
    id: 'json-yaml',
    slug: 'json-yaml',
    name: 'JSON ↔ YAML Converter',
    shortDescription: 'Convert JSON to YAML or YAML to JSON with validated syntax.',
    category: 'text-data',
    keywords: ['json to yaml', 'yaml to json', 'yaml converter', 'convert yaml', 'json yaml online'],
    icon: 'braces',
    featured: false,
    popularity: 15,
    relatedToolIds: ['json-formatter', 'json-to-csv', 'csv-to-json', 'base64'],
    relatedGuides: ['json-formatting-validation', 'yaml-vs-json'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['JSON', 'YAML'],
    outputTypes: ['YAML', 'JSON'],
    maxInputBytes: 5242880,
    reviewedAt: '2026-12-07',
    seo: {
      title: 'JSON ↔ YAML Converter',
      description:
        'Convert JSON to readable YAML or YAML back to JSON with syntax validation, indentation control and local processing. No upload required.',
      intro:
        'Translate configuration between JSON and YAML without a terminal. The converter validates both formats, preserves data types and shows a clear error when the document is malformed.',
      howItWorks: [
        'Choose JSON → YAML or YAML → JSON.',
        'Paste the document and pick a two- or four-space indent.',
        'Convert, review the output, then copy or download it.',
      ],
      faq: [
        {
          question: 'Is this a lossless conversion?',
          answer:
            'For ordinary JSON values, yes. YAML supports extra features such as anchors, tags and multiple documents; this tool keeps the data model and rejects multi-document streams instead of silently dropping parts.',
        },
        {
          question: 'Why did my YAML fail to parse?',
          answer:
            'Indentation is significant. Tabs, misaligned list items and duplicate keys are common causes. The parser reports the first problem with a line and column where available.',
        },
        {
          question: 'Are comments preserved?',
          answer:
            'Comments survive YAML-to-YAML editing, but a conversion to JSON drops them because JSON has no comment syntax. Convert to JSON only when comments are not needed.',
        },
        {
          question: 'Is the document uploaded?',
          answer:
            'No. Parsing and serialization run in this tab. The YAML parser does not execute application code, and no text is sent to a server.',
        },
      ],
      limitations: [
        'One YAML document per conversion; multi-document streams are rejected.',
        'JSON comments are not supported because JSON has no comment syntax.',
        'Maximum input is 5 MiB.',
      ],
    },
  },
  {
    id: 'organize-pdf',
    slug: 'organize-pdf',
    name: 'Organize PDF Pages',
    shortDescription: 'Rotate, reorder or delete pages and save a new PDF.',
    category: 'pdf',
    keywords: ['organize pdf', 'rotate pdf', 'reorder pdf pages', 'delete pdf pages', 'pdf page organizer'],
    icon: 'layers',
    featured: false,
    popularity: 10,
    relatedToolIds: ['pdf-workspace', 'merge-pdf', 'split-pdf', 'jpg-to-pdf'],
    relatedGuides: ['organize-pdf-guide', 'split-merge-pdf-guide'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['PDF', 'Page actions'],
    outputTypes: ['New PDF'],
    maxInputBytes: 104857600,
    reviewedAt: '2026-12-08',
    seo: {
      title: 'Organize PDF – Rotate, Reorder, Delete',
      description:
        'Rotate, reorder or delete pages from a PDF and download a new file. Works locally in your browser; encrypted and corrupt PDFs are rejected.',
      intro:
        'Fix a sideways scan, move a page or remove a blank sheet without paying for a PDF editor. The source stays in the tab and the result is a new PDF with the page order you choose.',
      howItWorks: [
        'Choose a PDF up to 100 MiB.',
        'Rotate, move up/down or delete pages in the list.',
        'Create the PDF and download it.',
      ],
      faq: [
        {
          question: 'Can I rotate only one page?',
          answer:
            'Yes. Use Rotate on a single row to add 90° clockwise each time. Rotate all applies the same 90° step to every page in the output.',
        },
        {
          question: 'When should I use Organize PDF instead of PDF Workspace?',
          answer:
            'Use Organize PDF for one PDF when you only need to rotate, reorder or delete pages. Use PDF Workspace when you also need to combine several PDFs, or to untick pages and build a selected-pages PDF in one session. Use Split PDF when you already know the exact ranges to extract.',
        },
        {
          question: 'Does reordering change the original?',
          answer:
            'No. A new PDF is created from copied pages; the original file on disk is untouched. Download the new file and keep the original as a backup.',
        },
        {
          question: 'What happens to forms and bookmarks?',
          answer:
            'Copied pages keep their visual content. Interactive forms, bookmarks, attachments and some document metadata may not survive because a new document is assembled.',
        },
        {
          question: 'Is the PDF uploaded?',
          answer:
            'No. pdf-lib loads and copies pages in this tab. No file, filename or page text is transmitted to a server.',
        },
      ],
      limitations: [
        'Password-protected and corrupt PDFs are rejected.',
        'Forms, bookmarks and some metadata may not survive.',
        'Maximum 100 MiB per file.',
      ],
    },
  },
  {
    id: 'exif-remover',
    slug: 'exif-remover',
    name: 'EXIF Metadata Viewer & Remover',
    shortDescription: 'Inspect metadata, remove EXIF/GPS losslessly and batch-clean photos.',
    category: 'image',
    keywords: [
      'exif remover',
      'remove metadata from photo',
      'exif viewer',
      'remove gps from image',
      'photo metadata',
      'remove exif from jpeg',
      'remove heic metadata',
    ],
    icon: 'eye-off',
    featured: false,
    popularity: 3,
    relatedToolIds: ['image-compressor', 'heic-to-jpg', 'image-to-base64'],
    relatedGuides: ['remove-exif-metadata', 'remove-exif-iphone-android'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['JPG', 'PNG', 'WebP', 'HEIC', 'HEIF', 'Up to 20 photos per batch'],
    outputTypes: ['Metadata list', 'Lossless clean image', 'Clean JPG from HEIC', 'ZIP archive'],
    maxInputBytes: 20971520,
    reviewedAt: '2026-12-28',
    seo: {
      title: 'Remove EXIF Metadata from Photos',
      description:
        'View EXIF, GPS and XMP metadata and remove it losslessly from JPG, PNG or WebP. Convert HEIC to clean JPG and batch-clean up to 20 photos locally.',
      intro:
        'See what a photo reveals before you post it, then download a clean copy with EXIF, GPS, XMP and embedded thumbnails removed. JPG, PNG and WebP files are stripped losslessly without recompression, JPEG orientation is preserved, and HEIC/HEIF photos convert to clean JPG. Add several photos to clean a batch and download a ZIP.',
      howItWorks: [
        'Choose one or more JPG, PNG, WebP, HEIC or HEIF photos (up to 20 MiB each, 20 files per batch).',
        'Review the metadata fields found in the single-photo preview, or the per-file batch list.',
        'Download the clean image or the ZIP of all cleaned photos. The originals stay untouched.',
      ],
      faq: [
        {
          question: 'Does removing EXIF reduce image quality?',
          answer:
            'No for JPG, PNG and WebP. This tool copies the compressed image data and removes metadata containers instead of decoding and recompressing through a canvas. JPEG orientation is preserved with a minimal orientation-only EXIF block; GPS, camera, XMP, IPTC, comments and embedded thumbnails are removed. HEIC/HEIF cannot be losslessly stripped in the browser, so it is decoded and converted to a clean JPG.',
        },
        {
          question: 'What metadata is removed?',
          answer:
            'For JPEG: EXIF (except the Orientation tag when needed), GPS, XMP, IPTC, comments and embedded thumbnail segments. For PNG: tEXt, zTXt, iTXt, tIME and eXIf chunks while pixels remain untouched. For WebP: EXIF and XMP chunks except a minimal Orientation tag. ICC colour profiles are kept for JPEG/WebP/PNG where present.',
        },
        {
          question: 'Can I clean several photos at once?',
          answer:
            'Yes. Add up to 20 photos (up to 20 MiB each). Each valid photo is prepared locally with its own Save button, and Download clean copies (ZIP) packages all successful results into one archive. Failed files are listed with the reason instead of being silently skipped.',
        },
        {
          question: 'Why does my photo show no fields?',
          answer:
            'The image may have no EXIF, or its metadata may be in a format the reader does not expose. You can still download a metadata-free copy from the same panel.',
        },
        {
          question: 'Is the photo uploaded?',
          answer:
            'No. Metadata parsing, stripping and HEIC conversion run in this tab. No photo, filename or GPS value is sent to a server.',
        },
      ],
      limitations: [
        'JPG, PNG and WebP are stripped losslessly without recompression; colour profiles are preserved, JPEG orientation is kept as minimal EXIF.',
        'HEIC/HEIF is converted to a clean JPG and loses the original HEIC container and metadata.',
        'Colour profile handling on PNG/WebP depends on the original chunks; vendor-specific maker notes are removed.',
        'Maximum 20 photos per batch and 20 MiB per file.',
      ],
    },
  },
  {
    id: 'favicon-generator',
    slug: 'favicon-generator',
    name: 'Favicon & App Icon Generator',
    shortDescription: 'Create favicons, full iOS + Android app icons and Windows desktop/mascot icon sets locally.',
    category: 'design',
    keywords: [
      'favicon generator',
      'app icon generator',
      'ios app icon',
      'android adaptive icon',
      'windows ico',
      'mascot icon',
      'ico generator',
      'favicon from png',
    ],
    icon: 'image',
    featured: false,
    popularity: 33,
    relatedToolIds: ['image-compressor', 'color-palette', 'qr-generator'],
    relatedGuides: ['favicon-guide'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['PNG', 'JPG', 'WebP', 'SVG'],
    outputTypes: ['ICO', 'PNG', 'ZIP', 'Web manifest', 'iOS AppIcon set', 'Android mipmaps'],
    maxInputBytes: 10485760,
    reviewedAt: '2026-12-28',
    seo: {
      title: 'Favicon & App Icon Generator',
      description:
        'Generate favicons, full iOS and Android app icon folders, and Windows desktop or mascot ICO sets in your browser. No upload, no account.',
      intro:
        'Create the complete icon set for a website, mobile app or Windows desktop app from one image. Choose Web favicon, iOS + Android, or Windows desktop / mascot; customize padding, background color and Android file name; preview live and download a ZIP with the full folder structure.',
      howItWorks: [
        'Choose Web favicon, iOS + Android app icon, or Windows desktop / mascot.',
        'Upload a PNG, JPG, WebP or SVG up to 10 MiB, then adjust padding, background color or Android file name.',
        'Check the live previews, choose PNG or WebP for previews, and download the complete ZIP package.',
      ],
      faq: [
        {
          question: 'What is inside the iOS + Android ZIP?',
          answer:
            'It mirrors a production app-icon folder: android/ with Play Store and web icons, mipmap densities from ldpi to xxxhdpi, adaptive-icon XML and background color, plus ios/ with iTunesArtwork images and AppIcon.appiconset including Contents.json. The default package contains 41 files.',
        },
        {
          question: 'What does the Windows desktop / mascot package include?',
          answer:
            'Also 24 files: icon.ico and PNGs from 16 to 512 px for your desktop app, mascot.ico and transparent mascot PNGs for a background-free mascot icon, an icon.rc resource script and a README.',
        },
        {
          question: 'How does the Android adaptive foreground work?',
          answer:
            'The foreground PNGs are transparent and placed inside the adaptive-icon safe zone, while values/ic_launcher_background.xml stores your chosen background color. The legacy and round launcher PNGs combine background and foreground, and the Play Store icon is an opaque square.',
        },
        {
          question: 'Can I upload an SVG?',
          answer:
            'Yes. Self-contained SVG files up to 10 MiB are rasterised locally in the browser. Scripts and inline event attributes are stripped before rendering; SVGs that depend on external resources may fail canvas export.',
        },
        {
          question: 'How is a non-square image handled?',
          answer:
            'The foreground is contained inside the icon square and centred, never stretched. Use the size slider to add padding or zoom in when you want an edge-to-edge crop.',
        },
        {
          question: 'Is anything uploaded?',
          answer:
            'No. Decoding, resizing, drawing, PNG encoding, ICO assembly and ZIP creation all happen in this browser tab. The generator has no upload step or account.',
        },
      ],
      limitations: [
        'PNG-based ICO only (no BMP fallback); modern Windows accepts PNG-compressed ICO entries.',
        'Maximum input is 10 MiB; the largest generated iOS iTunesArtwork is 1536×1536 px.',
        'SVG external resources and complex filters may not render during local canvas export.',
        'Fonts and tiny details become hard to read below 32 px; test the preview at small sizes.',
      ],
    },
  },
  {
    id: 'pdf-to-jpg',
    slug: 'pdf-to-jpg',
    name: 'PDF to JPG Converter',
    shortDescription: 'Render PDF pages as JPG or PNG and download a ZIP.',
    category: 'pdf',
    keywords: ['pdf to jpg', 'pdf to png', 'convert pdf to image', 'pdf to jpeg', 'pdf page image'],
    icon: 'image',
    featured: false,
    popularity: 12,
    relatedToolIds: ['pdf-to-text', 'pdf-workspace', 'jpg-to-pdf', 'image-compressor'],
    relatedGuides: ['pdf-to-jpg-guide', 'organize-pdf-guide', 'pdf-to-jpg-300-dpi'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['PDF', 'Page range'],
    outputTypes: ['JPG', 'PNG', 'ZIP'],
    maxInputBytes: 104857600,
    reviewedAt: '2026-12-08',
    seo: {
      title: 'PDF to JPG Converter – Free & No Upload',
      description:
        'Render PDF pages as JPG or PNG at 96, 150 or 300 DPI and download a ZIP. Runs entirely in your browser; no upload or account.',
      intro:
        'Turn each page of a PDF into an image for a slide, a preview or a print shop. Choose a page range, resolution and format; the pages render locally and are packaged in a ZIP.',
      howItWorks: [
        'Choose a PDF up to 100 MiB.',
        'Enter a page range and choose 96, 150 or 300 DPI.',
        'Render JPG or PNG pages and download the ZIP.',
      ],
      faq: [
        {
          question: 'Is the PDF uploaded?',
          answer:
            'No. PDF.js renders each page to a canvas in this tab. The PDF and the resulting images never leave your device.',
        },
        {
          question: 'Which resolution should I pick?',
          answer:
            '96 DPI is fine for screen previews, 150 DPI for most documents, and 300 DPI for print. Higher DPI means much larger images and more memory.',
        },
        {
          question: 'Can I convert only some pages?',
          answer:
            'Yes. Use the same range syntax as the other PDF tools: 1-3,5,8-10. The ZIP contains one image per selected page in that order.',
        },
        {
          question: 'Why is the text blurry?',
          answer:
            'Rendered pages are images. At low DPI, small text loses detail. Increase the DPI or use PDF to Text when you need selectable text.',
        },
      ],
      limitations: [
        'Pages are rasterized; text is no longer selectable.',
        '300 DPI can be slow and memory-heavy on large documents.',
        'Password-protected PDFs are rejected.',
      ],
    },
  },
  {
    id: 'pdf-to-text',
    slug: 'pdf-to-text',
    name: 'PDF to Text Extractor',
    shortDescription: 'Extract selectable text from PDF pages locally.',
    category: 'pdf',
    keywords: ['pdf to text', 'extract text from pdf', 'pdf text converter', 'copy text from pdf', 'pdf to txt'],
    icon: 'file-text',
    featured: false,
    popularity: 13,
    relatedToolIds: ['pdf-to-jpg', 'pdf-workspace', 'word-counter', 'text-toolkit'],
    relatedGuides: ['pdf-to-text-guide', 'organize-pdf-guide'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['PDF', 'Page range'],
    outputTypes: ['Plain text', 'TXT'],
    maxInputBytes: 104857600,
    reviewedAt: '2026-12-08',
    seo: {
      title: 'PDF to Text Converter – Free & Local',
      description:
        'Extract selectable text from PDF pages and copy or download it as TXT. Page ranges, page markers and local processing; no upload.',
      intro:
        'Copy the text layer from a PDF without retyping it. Choose pages, extract the selectable text and download a plain text file; the document is parsed in your browser.',
      howItWorks: [
        'Choose a PDF up to 100 MiB.',
        'Enter the pages and optionally add page markers.',
        'Extract, review the text, then copy or download it.',
      ],
      faq: [
        {
          question: 'Does it work on scanned PDFs?',
          answer:
            'No. Scanned pages contain images, not a text layer. Use OCR in a dedicated tool first; this extractor reports when no selectable text is found.',
        },
        {
          question: 'Why is the text order wrong in columns?',
          answer:
            'PDF text is stored as positioned glyphs, not reading-order paragraphs. Multi-column layouts can interleave. The extractor keeps the parser order and does not invent a layout.',
        },
        {
          question: 'Is the PDF uploaded?',
          answer: 'No. PDF.js reads the text layer in this tab. No file, filename or extracted text is transmitted.',
        },
        {
          question: 'Can I extract only some pages?',
          answer: 'Yes. Use ranges such as 1-3,5,8-10; page markers are optional.',
        },
      ],
      limitations: [
        'No OCR; scanned pages return little or no text.',
        'Multi-column reading order may differ from the visual order.',
        'Password-protected PDFs are rejected.',
      ],
    },
  },
  {
    id: 'pdf-workspace',
    slug: 'pdf-workspace',
    name: 'PDF Workspace',
    shortDescription: 'Merge, split, reorder, rotate and delete pages in one local session.',
    category: 'pdf',
    keywords: ['pdf workspace', 'merge and split pdf', 'reorder pdf pages', 'rotate pdf pages', 'local pdf editor'],
    icon: 'layers',
    featured: false,
    popularity: 4,
    relatedToolIds: ['merge-pdf', 'split-pdf', 'organize-pdf', 'pdf-to-jpg'],
    relatedGuides: ['split-merge-pdf-guide', 'organize-pdf-guide'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['PDFs (up to 20)', 'Page actions'],
    outputTypes: ['Merged PDF', 'Selected-pages PDF'],
    maxInputBytes: 104857600,
    reviewedAt: '2026-12-17',
    seo: {
      title: 'PDF Workspace — Merge, Split & Organize',
      description:
        'Merge PDFs and reorder, rotate, delete or extract selected pages in one local session. Nothing is uploaded; encrypted files are rejected.',
      intro:
        'Combine several PDFs, then arrange, rotate, remove or extract pages without bouncing between separate tools. Every operation runs in this browser tab. Choose PDF Workspace for multi-step jobs; use Merge PDF for a plain ordered combine, Split PDF for a named page range, or Organize PDF for rotating and rearranging one file.',
      howItWorks: [
        'Add up to 20 PDFs; their pages appear in one ordered workspace list.',
        'Move, rotate, delete or untick pages to keep them out of the selected export.',
        'Build a merged PDF or a PDF from selected pages, then download the result.',
      ],
      faq: [
        {
          question: 'When should I use PDF Workspace instead of Merge, Split or Organize PDF?',
          answer:
            'Use PDF Workspace when a job combines several steps in one session: add multiple PDFs, reorder or rotate pages, delete or untick pages, then export one merged PDF or a selected-pages PDF. Use Merge PDF for a quick ordered combine that keeps every page, Split PDF for extracting a known range from one file, and Organize PDF for rotating, moving or deleting pages in one PDF without combining files.',
        },
        {
          question: 'Are my PDFs uploaded to a server?',
          answer:
            'No. pdf-lib copies the chosen pages in this tab and creates a new Blob download. No file, filename or page content is transmitted.',
        },
        {
          question: 'Can I merge, reorder, rotate, delete and split in one session?',
          answer:
            'Yes. Add multiple PDFs to merge them, reorder or rotate pages, delete pages you do not want, or untick pages and use Build selected pages to extract only those.',
        },
        {
          question: 'What are the workspace limits?',
          answer:
            'Up to 20 PDFs, 100 MiB per file and 150 MiB total are accepted. Encrypted PDFs are rejected. Very large page counts use more memory; close other tabs if processing is slow.',
        },
        {
          question: 'Does this preserve forms, bookmarks and signatures?',
          answer:
            'Page copying keeps page content and rotation but may drop document-level features such as forms, bookmarks, attachments, tags and digital signatures. Keep the original for signed documents.',
        },
      ],
      limitations: [
        'Up to 20 PDFs, 100 MiB per file and 150 MiB total.',
        'Encrypted or password-protected PDFs are rejected.',
        'Copying pages can drop interactive forms, bookmarks and digital signatures.',
      ],
    },
  },
  {
    id: 'heic-to-jpg',
    slug: 'heic-to-jpg',
    name: 'HEIC to JPG Converter',
    shortDescription: 'Convert HEIC and HEIF photos to JPG locally, up to 20 at a time.',
    category: 'image',
    keywords: ['heic to jpg', 'heif to jpg', 'convert heic', 'iphone photo to jpg', 'heic converter'],
    icon: 'image',
    featured: true,
    popularity: 2,
    relatedToolIds: ['image-compressor', 'exif-remover', 'jpg-to-pdf'],
    relatedGuides: ['image-formats-explained', 'remove-exif-iphone-android'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'partial',
    inputTypes: ['HEIC', 'HEIF', 'Up to 20 files per batch'],
    outputTypes: ['JPG', 'ZIP'],
    maxInputBytes: 20971520,
    reviewedAt: '2026-12-28',
    seo: {
      title: 'HEIC to JPG Converter – Free & Local',
      description:
        'Convert HEIC and HEIF photos to standard JPG in your browser. Choose quality, batch up to 20 files, and download a ZIP. Nothing is uploaded.',
      intro:
        'Turn iPhone, iPad and camera HEIC/HEIF photos into standard JPG files that open on any device. The decoder runs locally in your browser; choose JPG quality, convert a batch of up to 20 photos and download one file or a ZIP.',
      howItWorks: [
        'Drop one or more .heic or .heif files into the dropzone, or choose them from your device (20 MiB each, up to 20 files).',
        'Pick a JPG quality, then select Convert to JPG. Each photo is decoded locally in the tab.',
        'Preview the result, then download the JPG or the ZIP of all converted files.',
      ],
      faq: [
        {
          question: 'Are my HEIC photos uploaded to convert them?',
          answer:
            'No. A HEIC/HEIF decoder is downloaded once as a page script and runs in your browser to decode each file locally. The photo, its filename and the converted JPG never leave your device.',
        },
        {
          question: 'Does converting HEIC to JPG lose quality?',
          answer:
            'The HEIC photo is decoded to pixels and stored again as JPEG at the quality you choose (default 92%). JPEG is lossy, so very low quality settings blur detail; 90–95% is a sensible balance for sharing and printing. Keep the original HEIC if you need the highest possible fidelity.',
        },
        {
          question: 'Why not keep HEIC?',
          answer:
            'HEIC saves space but many websites, forms, uploads and older Windows apps still reject it. Converting to JPG gives you a file those tools accept. If you only need to remove GPS metadata, EXIF Remover can also convert HEIC to a clean JPG.',
        },
        {
          question: 'Does the tool read Live Photos or HEIC sequences?',
          answer:
            'No. It converts the still image in each HEIC/HEIF file. Animated sequences, depth maps and auxiliary images are ignored.',
        },
      ],
      limitations: [
        'Input accepts HEIC/HEIF files up to 20 MiB each, 20 files per batch.',
        'Output is JPEG only; transparency and 10-bit HDR are converted to standard 8-bit JPEG.',
        'The HEIC decoder downloads on first use; offline conversion works after that script is cached.',
        'Corrupt or unsupported HEIC variants are reported per file and skipped.',
      ],
    },
  },
  {
    id: 'csv-cleaner',
    slug: 'csv-cleaner',
    name: 'CSV Cleaner',
    shortDescription: 'Trim, deduplicate, drop empty rows/columns and normalize dates in CSV.',
    category: 'text-data',
    keywords: [
      'csv cleaner',
      'clean csv',
      'remove duplicate rows csv',
      'trim csv whitespace',
      'normalize csv dates',
      'fix csv',
    ],
    icon: 'sparkles',
    featured: true,
    popularity: 7,
    relatedToolIds: ['csv-to-json', 'json-to-csv', 'json-formatter', 'text-toolkit'],
    relatedGuides: ['csv-vs-json', 'json-formatting-validation'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['CSV text', '.csv files up to 5 MiB'],
    outputTypes: ['Cleaned CSV'],
    maxInputBytes: 5242880,
    reviewedAt: '2026-12-28',
    seo: {
      title: 'CSV Cleaner – Dedupe, Trim & Fix Dates',
      description:
        'Clean CSV files locally: trim whitespace, remove duplicate and empty rows, drop empty columns and normalize dates. Paste or load up to 5 MiB.',
      intro:
        'Clean a messy CSV export before importing it into a spreadsheet, database or script. Trim stray spaces, collapse repeated whitespace, remove blank and duplicate rows, drop empty columns and normalize unambiguous dates — all locally in your browser.',
      howItWorks: [
        'Paste CSV text or load a .csv file up to 5 MiB.',
        'Choose a delimiter or let auto-detect decide, and tick the cleaning steps you want.',
        'Select Clean CSV, review the row and column counts, then copy or download the cleaned CSV.',
      ],
      faq: [
        {
          question: 'How are duplicate rows decided?',
          answer:
            'Rows are compared after the selected cleaning steps (trimming, collapsing spaces, dropping empty columns and normalizing dates). The first occurrence is kept and later exact matches are removed. The header row is never treated specially, so repeated header rows in the middle of an export are removed too.',
        },
        {
          question: 'Which date formats are normalized?',
          answer:
            'Only unambiguous dates are changed to YYYY-MM-DD: ISO-like 2026-12-01, 2026/12/01 and 2026.12.01, plus day-first values with a day above 12 (31/12/2026) and month-first values with a day above 12 (12/31/2026). Ambiguous values such as 01/02/2026 and date-time strings are left untouched rather than guessed.',
        },
        {
          question: 'Does it preserve quoted cells and embedded commas?',
          answer:
            'Yes. The parser reads RFC 4180 quotes, doubled quotes, embedded commas and multiline cells. Output re-quotes any cell that needs it, and the detected or chosen delimiter is kept in the output.',
        },
        {
          question: 'Is my CSV uploaded to a server?',
          answer:
            'No. Parsing, cleaning and download generation happen in this tab. Your cells, filenames and output never leave your device or reach analytics.',
        },
      ],
      limitations: [
        'Maximum input is 5 MiB of CSV text or one .csv file.',
        'Dates with times, time zones and ambiguous day/month orders are not guessed.',
        'Excel formulas, merged cells and workbook styling are not read because the input is CSV, not .xlsx.',
        'Rows are padded to the widest row so columns stay aligned after cleaning.',
      ],
    },
  },
];

// --- Registry validation (fails the build/import if metadata is inconsistent) ---

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Tool registry error: ${message}`);
}

const TOOL_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validateRegistry(tools: ToolDefinition[]): void {
  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const tool of tools) {
    assert(TOOL_ID_PATTERN.test(tool.id), `invalid id "${tool.id}"`);
    assert(tool.slug === tool.id, `slug must equal id for "${tool.id}"`);
    assert(!ids.has(tool.id), `duplicate id "${tool.id}"`);
    assert(!slugs.has(tool.slug), `duplicate slug "${tool.slug}"`);
    ids.add(tool.id);
    slugs.add(tool.slug);
    assert(tool.name.trim().length > 0, `missing name for "${tool.id}"`);
    assert(tool.shortDescription.trim().length > 0, `missing short description for "${tool.id}"`);
    assert(tool.seo.title.trim().length > 0, `missing SEO title for "${tool.id}"`);
    assert(tool.seo.description.trim().length > 0, `missing SEO description for "${tool.id}"`);
    assert(tool.seo.intro.trim().length > 0, `missing intro for "${tool.id}"`);
    assert(tool.seo.faq.length > 0, `missing FAQ for "${tool.id}"`);
    assert(tool.seo.howItWorks.length > 0, `missing how-it-works for "${tool.id}"`);
    assert(tool.seo.limitations.length > 0, `missing limitations for "${tool.id}"`);
    assert(tool.relatedToolIds.length >= 1, `missing related tools for "${tool.id}"`);
    assert(Array.isArray(tool.relatedGuides), `missing related guides for "${tool.id}"`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(tool.reviewedAt), `invalid reviewedAt for "${tool.id}"`);
    assert(!tool.relatedToolIds.includes(tool.id), `"${tool.id}" links to itself as related`);
    assert(tool.localProcessing === true, `"${tool.id}" must declare local processing`);
    assert(tool.status === 'published' || tool.status === 'draft', `invalid status for "${tool.id}"`);
  }
  for (const tool of tools) {
    for (const related of tool.relatedToolIds) {
      assert(ids.has(related), `"${tool.id}" references unknown related tool "${related}"`);
    }
  }
  assert(new Set(tools.map((tool) => tool.seo.title)).size === tools.length, 'duplicate SEO titles');
  assert(new Set(tools.map((tool) => tool.seo.description)).size === tools.length, 'duplicate SEO descriptions');
}

validateRegistry(TOOLS_RAW.map((tool) => ({ ...tool, status: tool.status ?? 'published' })) as ToolDefinition[]);

export const TOOLS: ToolDefinition[] = TOOLS_RAW.map((tool) => ({ ...tool, status: tool.status ?? 'published' }));
export const PUBLISHED_TOOLS: ToolDefinition[] = TOOLS.filter((tool) => tool.status === 'published');

export function getTool(id: string): ToolDefinition {
  const tool = TOOLS.find((entry) => entry.id === id);
  if (!tool) throw new Error(`Unknown tool: ${id}`);
  return tool;
}

export function getToolsByCategory(category: CategoryId): ToolDefinition[] {
  return PUBLISHED_TOOLS.filter((tool) => tool.category === category);
}

export function getPopularTools(limit = 8): ToolDefinition[] {
  return [...PUBLISHED_TOOLS].sort((a, b) => a.popularity - b.popularity).slice(0, limit);
}

export function getRelatedTools(tool: ToolDefinition, limit = 4): ToolDefinition[] {
  const result: ToolDefinition[] = [];
  for (const id of tool.relatedToolIds) {
    const match = PUBLISHED_TOOLS.find((entry) => entry.id === id);
    if (match && !result.includes(match)) result.push(match);
  }
  if (result.length < limit) {
    for (const candidate of PUBLISHED_TOOLS.filter(
      (entry) => entry.category === tool.category && entry.id !== tool.id && !result.includes(entry),
    )) {
      result.push(candidate);
      if (result.length >= limit) break;
    }
  }
  if (result.length < limit) {
    for (const candidate of [...PUBLISHED_TOOLS].sort((a, b) => a.popularity - b.popularity)) {
      if (!result.includes(candidate) && candidate.id !== tool.id) result.push(candidate);
      if (result.length >= limit) break;
    }
  }
  return result.slice(0, limit);
}
