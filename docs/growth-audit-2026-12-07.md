# Growth audit — tinkerfern.work — 2026-12-07

This audit uses live Google Search Console data for the `sc-domain:tinkerfern.work` property, live PageSpeed Insights runs, and direct inspection of competitor pages. The four `.xlsx` files attached in chat were for `bioterralab.space`, not `tinkerfern.work`; the numbers below were read from Search Console directly and exported to `C:\Users\lam72\Downloads\tinkerfern-gsc\` during the session.

## 1. Search performance (3 months to 2026-12-07)

| Metric | Value |
| --- | --- |
| Clicks | **0** |
| Impressions | **88** |
| CTR | **0%** |
| Average position | **56.2** |
| Mobile impressions / position | 79 / 56.58 |
| Desktop impressions / position | 9 / 52.67 |
| Indexed pages | 43 |
| Known pages | 54 in the submitted sitemap |
| Breadcrumbs valid | 8 |
| HTTPS pages | 22 |

Impressions only started on 2026-12-02 and jumped to 33 on 12-03 and 54 on 12-04. This is a newly indexed site, not a site that lost rankings. The problem is that almost every page ranks on page 5–8, where nobody clicks.

### Queries with impressions

| Query | Impressions | Position |
| --- | --- | --- |
| correct json format | 2 | 68.5 |
| share percentage calculator | 1 | 4.0 |
| url encode dash | 1 | 72.0 |
| color contrast | 1 | 78.0 |
| url-encoding | 1 | 82.0 |
| contrast color generator | 1 | 85.0 |

The one query at position 4 (`share percentage calculator`) still has 0 clicks, but it is a single impression. The percentage page is the clearest candidate for a title/description rewrite because the intent match is already strong.

### Pages with impressions

| Page | Impressions | Average position |
| --- | --- | --- |
| `/guides/json-formatting-validation` | 20 | 54.8 |
| `/guides/url-encoding-explained` | 18 | 70.4 |
| `/guides/jwt-structure-common-mistakes` | 11 | 52.5 |
| `/guides/unix-timestamps-explained` | 8 | 50.4 |
| `/guides/color-contrast-basics` | 8 | 58.1 |
| `/tools/uuid-generator` | 6 | 54.8 |
| `/guides/image-formats-explained` | 3 | 36.7 |
| `/tools/json-formatter` | 3 | 51.0 |
| `/tools/percentage-calculator` | 2 | 5.0 |
| `/tools/text-diff` | 2 | 81.5 |

Guides are doing the discovery work; tool pages are barely visible. That is the opposite of a mature utility site, where tool pages own the commercial queries. The new guide → tool and tool → guide links are therefore the right direction, but the site needs more tool-intent pages that target specific jobs rather than only generic tool names.

## 2. PageSpeed Insights

Desktop (live, 2026-12-07): **100 performance, 96 accessibility, 100 best practices, 100 SEO**. Mobile before the CSP fix: **100 performance, 100 accessibility, 96 best practices, 100 SEO**; FCP 0.9 s, LCP 0.9 s, TBT 0 ms, CLS 0, Speed Index 2.5 s.

The best-practices score was 96 because the report-only CSP contained `upgrade-insecure-requests`, which browsers ignore in a report-only policy. The directive was removed from both `vercel.json` and `public/_headers`. After deploying commit `aa5d957`, the live mobile run reports **100 performance, 100 accessibility, 100 best practices, 100 SEO**.

The earlier desktop screenshot showed a 769 ms dependency chain through `storage.*.js`. The LCP is already 0.2–0.9 s and performance is 100, so this is not the growth bottleneck. The real bottleneck is ranking, not speed.

## 3. What high-ranking competitors do

Observed directly on 2026-12-07:

### iLovePDF / iLoveIMG

- A task hub with 30+ PDF actions (merge, split, compress, convert, sign, OCR, rotate, protect, unlock, page numbers, compare, redact).
- Workflows that combine several actions, plus desktop and mobile apps.
- Multiple languages and a very clear “select a tool” home page.
- The brand is the destination: users search “merge pdf” and recognise the name.

Why users click: breadth and trust. They expect every adjacent PDF job to exist, and the tool hub answers “what else can I do?” without a new search.

### TinyWow

- 250+ tools across PDF, image, video, AI and file conversion.
- Many format-specific pages (PNG to PDF, HEIC to PDF, WEBP to PDF, TIFF to PDF).
- A free tier with a visible premium upsell.

Why users click: a single site covers an unusual format or one-off job. The long-tail pages do the acquisition.

### JSONFormatter.org

- Formatter, validator, editor, tree view, save/share and converters to XML, CSV and other formats.
- Dedicated pages for each adjacent formatter (HTML, YAML, CSV, XML).
- Familiar brand for the exact query “json formatter”.

Why users click: depth and adjacent formats. A developer who needs JSON today may need YAML tomorrow.

### TinyPNG

- One job, extremely clear: drop an image, get a smaller image.
- Smart lossy compression, before/after size, batch, API and plugins.
- The homepage is the tool; there is almost no navigation friction.

Why users click: the promise is immediate and the interface removes decisions.

### Squoosh

- Local/WASM codecs, codec-by-codec quality control, side-by-side comparison and detailed output settings.
- Transparent about what each codec does.

Why users click: users who care about quality or privacy trust the visible controls and the local-processing model.

### jwt.io

- Decode, verify and generate JWTs in one screen.
- Signature verification and algorithm selection are visible, with libraries and documentation.
- It is treated as the reference implementation by developers.

Why users click: it is the canonical answer, not just another decoder.

## 4. Gaps this site can realistically close

| Gap | Response in this pass |
| --- | --- |
| No PDF split/organise tool | Added **Split PDF & Extract Pages** with page ranges and order preservation |
| Base64 was text-only | Added **Image to Base64** with data URL, CSS and HTML output |
| No dedicated contrast checker | Added **Color Contrast Checker** with WCAG AA/AAA results and best-text suggestion |
| UUID page only generated v4 | Added **UUID v7** with a timestamp layout and sortable output |
| No target-size image entry points | Added `/tools/image-compressor/100kb`, `/200kb`, `/500kb` with a real configured target |
| Weak privacy positioning in search | Added `/private-tools`, a substantive local-processing hub, and linked it from home/footer |
| Generic guide titles | Rewrote the JSON guide for “correct JSON format”, added a dash section to the URL guide, and added the contrast-checker section |
| Percentage page at position 4–5 | Rewrote title/description/keywords around “share percentage calculator” |
| Weak internal links for new tools | Added home use-case links, guide links, related tools and preset links |

## 5. What was deliberately not done

- No fake ratings, review counts, prices, app links, keyword volumes or “#1” claims.
- No doorway pages for every possible query; the three image target pages have distinct content and a real configured behaviour.
- No HEIC support without a licensed decoder.
- No batch ZIP or WASM codec claims that the current build cannot deliver.
- No link buying or spam distribution.

## 6. Next measurement window

After deployment:

1. Submit the updated sitemap and request indexing for the new tool pages and `/private-tools`.
2. Check Coverage after 48 hours: 64 indexable URLs, 0 unexpected noindex.
3. Check Performance after 14 and 28 days: impressions, average position, and whether the JSON/URL/contrast pages move from page 5–8 into page 2–3.
4. Use the first queries with impressions ≥10 and position ≤30 to decide the next content page, not guesses.

## 7. Deployment result (2026-12-07)

Commit `89a77da` deployed successfully to Vercel. The live canonical, OG URL and sitemap now all use `https://www.tinkerfern.work`, matching the apex → www redirect. The live sitemap was resubmitted and reports **90 pages discovered**, Success, last read 2026-12-08. The live mobile PageSpeed run after deployment is **100 performance / 100 accessibility / 100 best practices / 100 SEO**.

## 8. Internationalization and the next growth layer

Competitor observation: iLovePDF and Smallpdf publish localized tool hubs and UI in 20+ languages; Adobe and TinyWow also localize their acquisition pages. JSONFormatter.org and most developer-tool sites are English-only, which leaves localized developer queries under-served. Localized pages are therefore both a traffic channel and a differentiation opportunity for privacy-first tools.

Implemented in this pass:

- Fully localized home pages for Spanish, Portuguese, French, German, Italian, Russian, Indonesian, Japanese, Korean, Simplified Chinese, Arabic (RTL) and Vietnamese.
- Translated header, footer, skip link, language selector and update notice, plus localized title/description/H1/benefits/privacy section/FAQs.
- Reciprocal hreflang cluster with x-default, localized canonical and OG locale, RTL/CJK layout checks.
- Language selector in the header and mobile menu, native-name links in the footer, docs/I18N.md scope and quality notes.
- New JSON ? YAML converter (33 tools) and two new guides: YAML vs JSON, password length (17 guides).

The tool workbenches and long-form guides remain English in this phase. Claiming otherwise would be inaccurate.


## 9. Live update — 2026-12-08

- Clicks: **1** (first click on the JSON guide).
- Impressions: **110** (up from 88).
- CTR: **0.9%**.
- Average position: **48.7** (up from 56.2).
- Top queries: share percentage calculator, correct json format, color contrast, unix timestamp example, hex color palette generator, percent encoding javascript.
- Interpretation: indexing and relevance are improving, but the site is still on page 5 on average. The niche tools and 12 localized homes are the next attempt to earn queries where large brands are not the default answer.

