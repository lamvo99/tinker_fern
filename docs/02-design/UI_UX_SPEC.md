# UI/UX specification

## Design direction
A calm, premium-feeling productivity utility: clean, practical, low-noise, tool-first. Avoid a generic blog look, heavy gradients, oversized marketing hero, or ad-first layouts. Visual hierarchy should make the task and primary action obvious.

## Primary navigation
Desktop header: logo/brand, Tools, Categories, Guides, Apps, About; right side search shortcut and theme toggle. Mobile: brand + search + menu button; menu opens accessible sheet/drawer with the same destinations.

## Home layout (top to bottom)
1. Header (sticky only if measured useful; don't consume excessive vertical space).
2. Hero: short value proposition, search field, 4–6 popular tool shortcuts.
3. Popular tools grid (6–8 cards).
4. Browse categories (Image, Text & Data, Generators, Calculators, Color & Design).
5. Recently used / favorites module (only when local data exists; otherwise hide or show a non-intrusive prompt).
6. Featured apps (Pixora/Namerly only after content verified; compact cards).
7. Guides/resources (3 latest evergreen, curated articles).
8. Footer with categories, app links, privacy, terms, contact and attribution.

## Tool detail page layout
1. Breadcrumbs.
2. H1 + one-sentence task description + local-processing note.
3. Tool workbench as the dominant first-screen area.
4. Tool-specific controls and output; no article before the tool.
5. Help/how it works, supported formats/limits, privacy note, FAQ (real questions only).
6. Related tools (3–6 contextually related links).
7. Contextual app CTA only when a verified app expands the workflow.

## Category page
- Breadcrumb, category title and short intro.
- Filter/search within category, tool cards with clear task labels.
- Do not use endless infinite scroll; use a simple grid and accessible pagination only if needed.
- Include a short category guide and links to representative tools.

## Tools index
- Search field, category filters, popular/recent sort, responsive card grid.
- Tool cards: icon, name, one-line task, “Runs in browser” indicator where true.
- Empty search state suggests clearing query and categories.

## Apps index/detail
- App index groups by platform/use case; no unsupported badges.
- App detail: value proposition, screenshots, capabilities, platform, requirements, privacy model, verified download CTA, related web tools, release notes if available.
- CTA must open official store or official product site; external links use safe rel attributes.

## Guides
- Guide index with categories and search.
- Article layout: title, updated date only when actually reviewed, table of contents for long content, author/editor identity only if real, cited references, related tools.
- Avoid templated near-duplicate SEO pages.

## Screen inventory (15 route templates / screens)
S01 Home `/`  
S02 Tools index `/tools`  
S03 Category detail `/category/:slug`  
S04 Tool detail `/tools/:slug` (one template, tool-specific module)  
S05 Guides index `/guides`  
S06 Guide detail `/guides/:slug`  
S07 Apps index `/apps`  
S08 App detail `/apps/:slug`  
S09 About `/about`  
S10 Privacy `/privacy`  
S11 Terms `/terms`  
S12 Contact/feedback instructions `/contact`  
S13 Search results `/search?q=` (client-side; query sanitized, no personal data)  
S14 Offline fallback `/offline`  
S15 404 page

## Interaction states required
- Default/empty, focused, valid input, invalid input, processing, success, recoverable error, unsupported format, oversized file, no result, copied, download started, storage unavailable, offline, reduced-motion.
- Status changes announced using polite live region; errors associated with relevant input.
- Disable primary action only when operation cannot proceed; explain why.

## Responsive breakpoints
- Small mobile: 320–479px, one column, controls stacked.
- Large mobile: 480–767px, one/two columns depending card.
- Tablet: 768–1023px, 2–3 card columns.
- Desktop: 1024–1439px, 3–4 columns; tool workbench max width.
- Wide: >=1440px, centered content max 1200px; avoid overly wide text.

## Responsive rules
- Content container max 1200px; article text max 72ch.
- Tool workbench max 920px; output preview never overflows viewport.
- Touch target target >=44x44 CSS px (design goal; WCAG 2.2 minimum target-size exceptions assessed).
- Avoid hover-only actions; provide visible button or focus equivalent.
- No horizontal page scroll at 320px except intentional scrollable code output with accessible wrapper.

## UI content voice
Concise, calm, specific. Use task verbs: Compress, Resize, Convert, Format, Generate, Copy, Download. Avoid exaggerated claims (“best”, “100% secure”, “perfect”) unless substantiated.
