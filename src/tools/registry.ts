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
  | 'image-resizer'
  | 'image-converter'
  | 'word-counter';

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
    popularity: 1,
    relatedToolIds: ['base64', 'text-toolkit', 'text-diff'],
    relatedGuides: ['json-formatting-validation'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['JSON text'],
    outputTypes: ['Formatted JSON', 'Minified JSON', 'Validation result'],
    maxInputBytes: 1024 * 1024,
    reviewedAt: '2026-12-02',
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
    popularity: 2,
    relatedToolIds: ['text-diff', 'base64', 'json-formatter'],
    relatedGuides: ['json-formatting-validation'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text'],
    outputTypes: ['Transformed text', 'Counts'],
    maxInputBytes: 1024 * 1024,
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Text Toolkit — Case & Line Tools',
      description:
        'Convert case, trim lines, remove blank or duplicate lines, sort and reverse lines, and count words, characters and bytes. Unicode-aware and fully local.',
      intro:
        'A focused set of text transformations for drafts, data files and code comments. Every operation previews its result before you copy or download it, and your text stays in the browser.',
      howItWorks: [
        'Paste or type text into the input area.',
        'Pick a case or cleanup action, or use a line operation such as sort or deduplicate.',
        'Review the preview and counts, then copy or download the result. Reset restores an empty workbench.',
      ],
      faq: [
        {
          question: 'Is word counting accurate for every language?',
          answer:
            'Word count splits on Unicode whitespace. That is accurate for space-separated languages such as English and Vietnamese, but Chinese, Japanese and Thai text without spaces will count as one word per whitespace-free run.',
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
    popularity: 3,
    relatedToolIds: ['text-toolkit', 'json-formatter', 'base64'],
    relatedGuides: ['json-formatting-validation'],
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
    popularity: 4,
    relatedToolIds: ['json-formatter', 'text-toolkit', 'uuid-generator'],
    relatedGuides: ['json-formatting-validation'],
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
    popularity: 5,
    relatedToolIds: ['color-palette', 'uuid-generator', 'image-resizer'],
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
    popularity: 6,
    relatedToolIds: ['uuid-generator', 'base64', 'qr-generator'],
    relatedGuides: ['naming-workflow'],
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
    name: 'UUID Generator',
    shortDescription: 'Generate up to 100 RFC 9562 version 4 UUIDs.',
    category: 'developer',
    keywords: ['uuid generator', 'guid generator', 'uuid v4', 'random uuid'],
    icon: 'fingerprint',
    featured: false,
    popularity: 9,
    relatedToolIds: ['password-generator', 'base64', 'json-formatter'],
    relatedGuides: ['naming-workflow'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Count'],
    outputTypes: ['UUID v4 list', 'TXT file'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'UUID Generator — Version 4',
      description:
        'Generate 1 to 100 random version 4 UUIDs in your browser. Cryptographically secure, canonical format, copy all or download as a text file.',
      intro:
        'Produce random version 4 UUIDs for database keys, request identifiers and test fixtures. Generation uses the Web Crypto API and the canonical 8-4-4-4-12 format, and no identifiers are stored.',
      howItWorks: [
        'Enter how many UUIDs you need, from 1 to 100.',
        'Select Generate. Each value is produced with cryptographic randomness and the correct version and variant bits.',
        'Copy all values or download them as a plain text file.',
      ],
      faq: [
        {
          question: 'Are these real version 4 UUIDs?',
          answer:
            'Yes. The version nibble is 4 and the variant bits are 10xx, as required by RFC 9562. When crypto.randomUUID is unavailable, the generator builds the same format from crypto.getRandomValues.',
        },
        {
          question: 'Can two generated UUIDs collide?',
          answer:
            'Version 4 UUIDs have 122 random bits. Collisions are theoretically possible but practically negligible; no generator can guarantee absolute uniqueness.',
        },
        {
          question: 'Are UUIDs stored anywhere?',
          answer:
            'No. They exist only on the page until you copy or download them, and they are never written to storage or sent over the network.',
        },
      ],
      limitations: [
        'Version 4 only; time-based and name-based UUIDs are out of scope.',
        'Maximum 100 UUIDs per batch.',
        'Randomness quality depends on the browser’s crypto implementation.',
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
    popularity: 7,
    relatedToolIds: ['color-converter', 'qr-generator', 'image-compressor'],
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
    popularity: 8,
    relatedToolIds: ['color-palette', 'image-converter', 'qr-generator'],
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
    keywords: ['percentage calculator', 'percent of', 'percentage change', 'percent increase'],
    icon: 'percent',
    featured: true,
    popularity: 10,
    relatedToolIds: ['date-calculator', 'unit-converter', 'color-converter'],
    relatedGuides: [],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Numeric values'],
    outputTypes: ['Numeric result', 'Formula explanation'],
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Percentage Calculator',
      description:
        'Calculate X% of Y, what percent X is of Y, and percentage change between two values. Formulas shown, decimals supported, zero denominators explained.',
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
    popularity: 11,
    relatedToolIds: ['percentage-calculator', 'unit-converter', 'text-toolkit'],
    relatedGuides: [],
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
    popularity: 12,
    relatedToolIds: ['percentage-calculator', 'date-calculator', 'image-resizer'],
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
    name: 'Image Compressor',
    shortDescription: 'Reduce JPG, PNG and WebP file size in your browser.',
    category: 'image',
    keywords: ['image compressor', 'compress jpg', 'compress png', 'reduce image size'],
    icon: 'compress',
    featured: true,
    popularity: 13,
    relatedToolIds: ['image-resizer', 'image-converter', 'qr-generator'],
    relatedGuides: ['image-compression-basics', 'image-formats-explained'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'partial',
    inputTypes: ['JPG', 'PNG', 'WebP'],
    outputTypes: ['Compressed image'],
    maxInputBytes: 20971520,
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Image Compressor — JPG, PNG, WebP',
      description:
        'Compress JPG, PNG and WebP images in your browser with a quality control and before/after size comparison. Files never leave your device. 20 MiB limit.',
      intro:
        'Shrink an image before uploading it to a site, sending it in a message or adding it to a project. Decoding and encoding happen in the browser tab, and the tool tells you honestly when compression made the file larger.',
      howItWorks: [
        'Drop a JPG, PNG or WebP file into the dropzone, or use the file picker.',
        'Adjust the quality for lossy output and choose an output format where supported.',
        'Compare the original and compressed size, then download the result with a safe filename.',
      ],
      faq: [
        {
          question: 'Is my image uploaded?',
          answer:
            'No. The file is read with the browser File API, decoded to an image bitmap and re-encoded with canvas. No image bytes or filenames are transmitted anywhere.',
        },
        {
          question: 'Why did my PNG get larger?',
          answer:
            'Canvas PNG encoding is not always more efficient than the original encoder. If the output is larger, the tool says so and lets you keep the original instead of presenting a worse file as an improvement.',
        },
        {
          question: 'Is metadata preserved?',
          answer:
            'No. Canvas re-encoding strips EXIF and other metadata, including location data. Pixel orientation follows the browser’s decoded image.',
        },
      ],
      limitations: [
        'Accepts JPG, PNG and WebP up to 20 MiB.',
        'SVG and animated GIF are rejected in this version.',
        'Canvas encoding strips metadata; transparent images converted to JPEG need a background color.',
      ],
    },
  },
  {
    id: 'image-resizer',
    slug: 'image-resizer',
    name: 'Image Resizer',
    shortDescription: 'Resize images with aspect lock, presets and contain/cover modes.',
    category: 'image',
    keywords: ['image resizer', 'resize image', 'change image dimensions', 'resize photo'],
    icon: 'frame',
    featured: true,
    popularity: 14,
    relatedToolIds: ['image-compressor', 'image-converter', 'qr-generator'],
    relatedGuides: ['image-compression-basics', 'image-formats-explained'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'partial',
    inputTypes: ['JPG', 'PNG', 'WebP'],
    outputTypes: ['Resized image'],
    maxInputBytes: 20971520,
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Image Resizer — Resize Photos Online',
      description:
        'Resize images to exact dimensions with an aspect-ratio lock, presets and contain or cover fit. Transparent formats stay transparent. Nothing is uploaded.',
      intro:
        'Set new pixel dimensions for an image and export a clean file. The aspect lock keeps proportions, presets cover common social sizes, and contain/cover modes make cropping behaviour explicit before you download.',
      howItWorks: [
        'Load a JPG, PNG or WebP image up to 20 MiB.',
        'Enter a width and height, or choose a preset. Keep the aspect lock on to avoid distortion.',
        'Select contain or cover, review the output dimensions, then choose the format and download.',
      ],
      faq: [
        {
          question: 'What is the difference between contain and cover?',
          answer:
            'Contain fits the whole image inside the target box and may leave empty space. Cover fills the box and crops the overflow. The preview and output dimensions show which behaviour is active.',
        },
        {
          question: 'Does resizing preserve transparency?',
          answer:
            'Transparency is preserved for PNG and WebP. JPEG cannot store transparency, so a background color is applied when exporting to JPEG.',
        },
        {
          question: 'What size limits apply?',
          answer:
            'The source file can be up to 20 MiB. Output dimensions must be positive integers with a maximum edge of 8192 px and a maximum area of 40 megapixels to protect low-memory devices.',
        },
      ],
      limitations: [
        'Maximum output edge 8192 px and 40 megapixels.',
        'SVG and animated GIF are not supported.',
        'JPEG output flattens transparency onto a chosen background color.',
      ],
    },
  },
  {
    id: 'image-converter',
    slug: 'image-converter',
    name: 'Image Format Converter',
    shortDescription: 'Convert images between JPG, PNG and WebP with true MIME checks.',
    category: 'image',
    keywords: ['image converter', 'png to jpg', 'jpg to webp', 'webp to png'],
    icon: 'repeat',
    featured: true,
    popularity: 15,
    relatedToolIds: ['image-compressor', 'image-resizer', 'color-converter'],
    relatedGuides: ['image-formats-explained'],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'partial',
    inputTypes: ['JPG', 'PNG', 'WebP'],
    outputTypes: ['JPG', 'PNG', 'WebP'],
    maxInputBytes: 20971520,
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Image Format Converter',
      description:
        'Convert images between JPG, PNG and WebP in your browser. Actual output MIME is verified, transparency is handled explicitly, and no image is uploaded.',
      intro:
        'Change an image’s container format for compatibility or file size. The converter checks the encoder’s real output type instead of trusting the requested extension, so you never download a mislabelled file.',
      howItWorks: [
        'Load a JPG, PNG or WebP image, up to 20 MiB.',
        'Choose the output format and quality, and a background color if transparency must be flattened.',
        'Review the actual MIME type and file size, then download with the correct extension.',
      ],
      faq: [
        {
          question: 'Is AVIF supported?',
          answer:
            'AVIF is offered only when the browser confirms it can encode it. Because encoder support varies, the option is hidden when unavailable rather than producing a broken file.',
        },
        {
          question: 'What happens to transparency when converting to JPEG?',
          answer:
            'JPEG cannot store an alpha channel. The tool requires an explicit background color so transparency is flattened predictably instead of turning black or white by accident.',
        },
        {
          question: 'Are animated images supported?',
          answer:
            'No. Animated GIF and animated WebP are rejected. Converting them would silently keep only one frame, which would be misleading.',
        },
      ],
      limitations: [
        'Inputs: JPG, PNG and static WebP up to 20 MiB.',
        'SVG and animated formats are rejected.',
        'AVIF output appears only where the browser supports encoding.',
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
    popularity: 7,
    relatedToolIds: ['text-toolkit', 'text-diff', 'json-formatter', 'base64'],
    relatedGuides: [],
    relatedApps: [],
    localProcessing: true,
    offlineSupport: 'verified',
    inputTypes: ['Plain text', '.txt files'],
    outputTypes: ['Word and character counts', 'Reading time', 'Post-limit status', 'Top keywords'],
    maxInputBytes: 1024 * 1024,
    reviewedAt: '2026-12-02',
    seo: {
      title: 'Word Counter & Character Counter',
      description:
        'Count words, characters, sentences, paragraphs and reading time in your browser. Check post and meta limits, top keywords. No upload.',
      intro:
        'Paste text or load a .txt file to see words, characters, sentences, paragraphs, reading time and post-limit status instantly. Counting happens in your browser, so drafts and client copy are never uploaded.',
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
            'Words use Intl.Segmenter word boundaries. Space-separated languages such as English and Vietnamese count naturally; Chinese, Japanese and Thai text without spaces may count as one segment per run. The tool does not claim linguistic accuracy for every language.',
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
        'Word segmentation depends on browser Intl.Segmenter support.',
        'Top keywords and longest word are skipped above 50,000 characters to keep counting responsive.',
        'Above 50,000 characters, characters are counted as UTF-16 code units for speed.',
        'Reading and speaking times are estimates.',
        'Top keywords exclude a short English stop-word list.',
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
