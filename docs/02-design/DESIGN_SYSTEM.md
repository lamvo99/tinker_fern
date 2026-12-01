# Design system

## Brand
The site brand is **TinkerFern** with the tagline **Simple, Useful Online Tools**.
The canonical origin is `https://tinkerfern.work`. The mark uses four rounded
tiles and a plus sign in mint `#62E6C5` and periwinkle `#8B9CFF`; the dark app-icon
background is `#0F172A`. Source assets live in `public/logo.svg`,
`public/favicon.svg` and `public/icons/`; configuration lives in
`src/config/site.ts`. Do not bake brand strings into tool logic.

## Color tokens (light theme)
- `--color-bg`: #F7F8FA (page background)
- `--color-surface`: #FFFFFF (cards/workbench)
- `--color-surface-muted`: #F0F2F5
- `--color-text`: #18202B
- `--color-text-muted`: #5B6472
- `--color-border`: #DCE1E8
- `--color-primary`: #3157D5 (brand/action blue)
- `--color-primary-hover`: #2748B8
- `--color-primary-contrast`: #FFFFFF
- `--color-success`: #18794E
- `--color-warning`: #946200
- `--color-danger`: #B42318
- `--color-focus`: #6D5EF7

## Dark theme
- `--color-bg`: #10141B
- `--color-surface`: #171D27
- `--color-surface-muted`: #202837
- `--color-text`: #F2F5F9
- `--color-text-muted`: #A8B2C1
- `--color-border`: #303B4B
- `--color-primary`: #8AA4FF
- `--color-primary-hover`: #A5B8FF
- `--color-primary-contrast`: #10141B
- Status colors must be tuned for contrast, not copied blindly from light theme.

## Color rules
- Primary blue is for primary actions, links and selected states; do not paint large surfaces with it.
- No colored gradient background in default UI.
- Success/danger colors communicate state, not decoration.
- Verify contrast: normal text >=4.5:1; large text >=3:1; non-text controls/focus indicators >=3:1 where applicable.

## Typography
- System font stack first: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- Optional self-hosted variable font only after bundle/performance review; never block rendering on remote font.
- Body 16px/1.55; small 14px/1.45; label 13px/1.4.
- H1 clamp(2rem, 4vw, 3.25rem); H2 1.5–2rem; H3 1.125–1.375rem.
- Use tabular numbers for calculator outputs.

## Spacing and geometry
4px base scale: 4, 8, 12, 16, 24, 32, 40, 48, 64.
- Card padding 20–24px desktop, 16px mobile.
- Card radius 14px; input/button radius 10px; pill only for small tags.
- Border 1px; subtle shadow only for overlays, not every card.

## Components
- Button: primary, secondary, tertiary, destructive; sizes sm/md/lg; loading state with text.
- Text input: label, optional hint, inline validation, clear action where useful.
- Search input: magnifier, clear button, keyboard shortcut hint on desktop.
- Tool card: icon, title, description, optional local/offline label.
- Breadcrumbs: semantic nav and current page.
- Tabs: keyboard arrow navigation, selected state.
- Dropzone: explicit file types/size, keyboard-operable file picker; drag/drop is enhancement.
- Toast: short confirmation, not sole method of communicating errors.
- Dialog/drawer: focus trap, Escape close, return focus.
- Skeleton: reserve dimensions; avoid CLS.
- Empty state: explanation + action.

## Iconography
Use one consistent outline icon family (Lucide recommended). Icons decorative unless they convey meaning; decorative icons aria-hidden. No emoji as primary product icon.

## Motion
- 120–200ms simple transitions; honor `prefers-reduced-motion`.
- No animation that delays tool operation or causes layout shift.
- Do not animate large background or cards by default.
