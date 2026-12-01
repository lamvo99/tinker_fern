# Visual QA report

Date: 2026-12-02
Method: Playwright screenshots of the production build (`astro preview`), desktop 1440×1000 and mobile 390×844, plus automated overflow checks at 320, 390, 768, 1366 and 1920 px. All 28 screenshots were regenerated after the TinkerFern rebrand.

## Screenshot index (`docs/qa/screenshots/`)

| Screen | Desktop | Mobile |
| --- | --- | --- |
| Home | `desktop-home.png`, `desktop-home-dark.png` | `mobile-home.png` |
| Tools index | `desktop-tools.png` | `mobile-tools.png` |
| Guides index | `desktop-guides.png` | `mobile-guides.png` |
| Guide detail | `desktop-guide-image-formats.png` | — |
| Apps index | `desktop-apps.png` | — |
| Privacy | `desktop-privacy.png` | `mobile-privacy.png` |
| Search | `desktop-search.png` | — |
| Every tool page | `desktop-tool-<slug>.png` (15 files) | `mobile-tools-json-formatter.png` |

28 screenshots total.

## Findings

### Fixed during review

1. Empty JSON output rendered as a large dark block above the empty-state text. The output region is now hidden until a valid result exists (same treatment for the Text Toolkit preview).
2. The theme toggle showed both sun and moon icons in light mode. The icon visibility logic was corrected; screenshots confirm a single icon.
3. The home page rendered an empty “Pick up where you left off” section on first visit. It is now hidden unless favorites or recents exist.
4. Category tiles on the tools index used one generic icon. They now use the category’s own icon.
5. Image tool preview grid left a half-width blank column before a result existed. A single preview now spans the available width.

### Reviewed and accepted

- Hero, search, popular tools, categories, guides and footer maintain clear hierarchy at desktop and mobile widths.
- Tool workbenches remain the dominant first-screen element; articles follow the tool.
- Code/output areas scroll internally and do not create page-level horizontal overflow.
- Tables, breadcrumbs, status regions and FAQ disclosure controls are legible in light and dark themes.
- Contrast and focus states pass automated checks; disabled primary actions read as disabled.
- No clipping, overlap, broken images or horizontal scrollbars were observed.

### Not visually verified

- Real Safari/WebKit and Firefox rendering (Chromium only in this environment).
- 200% browser zoom manual pass (automated 320 px reflow check covers the equivalent narrow layout).
- High-contrast forced-colors mode.
- Physical print rendering of QR codes.
