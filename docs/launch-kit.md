# Launch and backlink kit

The site cannot rank for head terms such as `pdf to jpg` or `json formatter` on page speed alone. Those results are held by domains with years of links and brand searches. The realistic path is:

1. Get the 95 indexable URLs crawled.
2. Win long-tail queries with specific, useful pages.
3. Earn a small number of real links so the domain stops looking new.

This kit is for the owner. Nothing here should be posted automatically, mass-posted, or repeated across communities. One honest post in the right place is worth more than twenty copied ones.

## Facts you can state truthfully

- 38 browser tools for PDF, images, text, data and calculations.
- Files are processed in the tab; there is no upload endpoint for documents or images.
- No account, no signup, no server-side storage.
- PDF work uses pdf-lib and PDF.js; images use canvas and `createImageBitmap`.
- Tools work offline after the page and its scripts are cached.
- Canonical host: `https://www.tinkerfern.work`.

Do not claim user counts, ratings, awards, “#1” positions, or security certifications that do not exist.

## P0 — Get the pages indexed

1. Open Search Console → URL Inspection.
2. Request indexing, one per day, in this order:
   - `/pdf-tools`
   - `/guides/json-formatting-validation`
   - `/guides/unix-timestamps-explained`
   - `/guides/hash-functions-explained`
   - `/tools/sort-lines`
   - `/guides/share-percentage-calculator`
   - `/guides/compress-image-to-100kb`
   - `/guides/remove-exif-iphone-android`
   - `/guides/pdf-to-jpg-300-dpi`
3. Re-submit `https://www.tinkerfern.work/sitemap.xml` after each deploy.
4. Check the Pages report weekly. “Discovered – currently not indexed” means Google knows the URL but sees too little value or crawl demand; improve the page or add internal links instead of resubmitting repeatedly.

## P1 — Keep publishing intent pages

The pages that currently earn impressions are guides, not tool pages. Continue with one or two guides per week, each answering a specific query and linking to the matching tool. Do not publish a page that only repeats the tool description.

Candidates, based on observed queries and real demand:

- `share percentage calculator` — covered by `/guides/share-percentage-calculator`.
- `unix timestamp example` — covered by the examples table in `/guides/unix-timestamps-explained`.
- `hex color palette generator` — a guide on building a palette from a base hex, linking to `/tools/color-palette`.
- `percent encoding javascript` — a JavaScript-focused section in `/guides/url-encoding-explained`.
- `remove exif from iphone` — covered by `/guides/remove-exif-iphone-android`.
- `compress image to 100kb` — covered by `/guides/compress-image-to-100kb`.
- `pdf to jpg 300 dpi` — covered by `/guides/pdf-to-jpg-300-dpi`.

Each new page should include a worked example, a limitation, and a link to the tool. That is what makes it different from the generic competitor page.

## P2 — Earn real links

These require the owner's accounts. Do them slowly and disclose affiliation.

### 1. Make the repository public (if it is safe to do so)

- Add the live URL and a one-paragraph description to the README.
- Add topics such as `privacy`, `local-first`, `pdf-tools`, `browser-tools`.
- A public repository is a legitimate, durable link and a place for people to verify the “no upload” claim.

Do not publish secrets, analytics IDs or private configuration. Review the repository before changing its visibility.

### 2. Show HN

Title: `Show HN: Browser tools that never upload your files`

Body:

> I built a set of small utilities that run entirely in the browser: PDF merge/split/organise, PDF to JPG, PDF to text, image compression, EXIF removal, JSON/YAML, text and calculation tools.
>
> The reason was practical. Most “free” PDF sites upload the document, and a few put the download behind a paywall. I wanted a version where the file stays in the tab, works offline after the first load, and does not need an account.
>
> The PDF tools use pdf-lib and PDF.js. There is no upload endpoint. Scanned PDFs return no text because there is no OCR yet; the tool says so instead of pretending.
>
> Site: https://www.tinkerfern.work
>
> I would value feedback on the PDF edge cases and on which tool is missing.

Post once. Answer questions honestly. Do not ask for upvotes.

### 3. Reddit

Read each community's rules first; many ban self-promotion or require a minimum account age.

- **r/SideProject** — a build story, not a link dump. Mention what you learned about local PDF processing and what is still missing.
- **r/webdev** — a technical post about running PDF.js in a worker and keeping the main thread responsive. Link the site only in a comment if asked.
- **r/pdf** — answer a real question about merging, rotating or extracting pages, then mention the local tool as one option. Do not start a promotional thread.
- **r/techsupport** — only answer existing questions about removing EXIF or compressing an image for a form. Never post unsolicited links.

### 4. Developer write-ups

Publish one technical article, for example:

- “Rendering PDF pages in the browser without uploading them”
- “Why `pdfjs-dist` 6 failed in Chromium and how I pinned 4.10.38”
- “Stripping EXIF without losing orientation”

Include a short author note and one link to the relevant tool. Submit to dev.to and Hashnode; do not repost the same text everywhere without a canonical link.

### 5. Directories

Submit an honest listing to:

- AlternativeTo
- Product Hunt (launch once, with a real demo)
- Tool directories that accept free browser tools

Use the same factual description. Do not buy links, use link exchanges, or create fake reviews.

## P3 — Improve CTR on pages that already rank

- Keep the title tag under about 60 characters and put the query first.
- Put the concrete outcome in the description: “no upload”, “300 DPI”, “under 100 KB”, “with examples”.
- For pages at positions 6–20, a better title and one new section can do more than a new page.
- Do not change a page that already earns clicks without a reason; the JSON guide is the current example of a page that works.

## Weekly review

- Indexed pages and “not indexed” reasons.
- Impressions by page, not just by query.
- Pages at positions 6–30: these are the next content targets.
- Any page that lost impressions after a title change; revert if it drops for two weeks.

## What not to do

- Do not buy backlinks or use automated link networks.
- Do not post the same text in many subreddits.
- Do not invent ratings, user numbers or “featured in” claims.
- Do not add OCR, HEIC or codec support until the licensing and memory work is real.
- Do not translate more pages until the existing 12 locales have a native review.
