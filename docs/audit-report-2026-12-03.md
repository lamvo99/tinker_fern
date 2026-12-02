# Audit and growth report — 2026-12-03

Scope: full repository audit (Astro static site), UI/UX, technical and on-page SEO, content, indexability and measurement readiness. This report records what was verified, what was changed, and what cannot be verified from the repository alone.

## 1. Evidence available

| Area | Evidence found | What it means |
| --- | --- | --- |
| Framework | Astro 5.16.5, `output: 'static'` | No server runtime; all tools run in the browser |
| Build | 58 HTML pages, 54 indexable URLs | 28 tools, 7 category pages, 12 guides, plus site pages |
| Sitemap | Generated from registry and guides | No hand-maintained URL list to drift |
| Analytics | Disabled by default; no vendor configured | No traffic, query, CTR or conversion data exists in the repo |
| Search Console / Bing exports | None found | Pages with impressions but low CTR cannot be identified yet |
| Ads | Disabled; `ads.txt` gate present | No publisher data; ad readiness is documented, not activated |
| Apps | No verified app metadata | App funnel remains hidden and noindex |

**Conclusion:** the code can be audited and improved, but organic performance cannot be measured until the owner deploys the current build, verifies the property in Search Console and supplies an analytics/consent decision. Any “top query” or “traffic dropped” claim without that data would be fabricated.

## 2. Main findings

### UI / UX

1. **Tool pages had no task-specific landing pages.** The Text Toolkit bundled case conversion, deduplication, sorting and whitespace cleanup into one generic page. Search intent is specific, so the bundled page competed poorly for each query. Fixed by four dedicated preset pages.
2. **JSON tooling lacked inspection aids.** No key sorting, tree view, error jump or conservative fix suggestion. Long JSON documents were hard to debug. Fixed.
3. **Image compression had only a quality slider.** High-intent queries such as “compress image to 100 KB” had no matching control. Added a target-size mode with an explicit failure message.
4. **Guides were a dead end.** An article linked to tools but not to the next guide. Added previous/next navigation, same-topic guides and an RSS feed.
5. **New PDF tools had no navigation surface.** Added to the tool index, category, related tools and home use cases.
6. **Accessibility regression in code blocks.** Syntax-highlighted comments used a 3.04:1 contrast ratio on the dark code background. Switched to the high-contrast Shiki theme; axe now passes for the new guides.

### Technical / on-page SEO

1. **Content depth was the main organic constraint.** Only six guides existed, all in a narrow set of topics, while the registry contained tools whose questions were unanswered (timestamps, JWTs, CSV/JSON, PDFs, URL encoding, hashing).
2. **Internal link mesh was thin for new tools.** Tools index and category links existed, but home use cases and guide links did not cover the new tools. Added inbound links from home use cases and from guides.
3. **Indexability was already in good shape.** Canonical host, sitemap, robots, noindex boundaries, unique metadata and OG images are generated and checked. The remaining live risk is the apex → www redirect mismatch, which is an owner/host setting.
4. **No feed for content discovery.** Added `/rss.xml` with absolute links, discovery `<link>` in the head, and host headers so it is served as `application/rss+xml` on Vercel/Netlify-style hosts.
5. **Structured data was already present** for tools (WebApplication + FAQ + breadcrumbs), guides (Article + breadcrumbs) and the home page. New guides inherit it automatically.

### Content

The six new guides target questions the tools already answer, with original explanations, examples, trade-offs and official references:

- Unix timestamps: seconds vs milliseconds, time zones, DST ambiguity, the 2038 limit.
- JWT structure: Base64URL is not encryption, claims, algorithm pitfalls, storage.
- CSV vs JSON: types, nesting, quoting, BOM, conversion and formula-injection risks.
- Images to PDF: page sizes, effective resolution, contain/cover, accessibility limits.
- URL encoding: RFC 3986, reserved characters, `%20` vs `+`, double encoding.
- Hash functions: checksums vs passwords, salting/KDFs, HMAC vs signatures.

Each guide links to at least three relevant tools and appears on at least three tool pages. That brings the guide set to 12; the original programme target is 15, so three more are still backlog rather than being claimed as done.

### Index / traffic

There is no repository evidence of a manual action, a robots block, a canonical conflict or a sitemap error on the live host beyond the known apex/www mismatch. The current build is technically indexable. The actual blockers to growth are:

1. Deploying the current build and setting one primary host (apex or www).
2. Verifying Search Console/Bing and supplying a privacy-respecting analytics endpoint.
3. Producing content for queries that the tools can satisfy, then using Search Console data to prioritise the next pages.
4. Supplying verified app data and legal/contact values, which currently block parts of the funnel and the release gate.

## 3. Highest-leverage next steps

| Priority | Action | Owner |
| --- | --- | --- |
| P0 | Deploy current build and choose the canonical host | Owner |
| P0 | Verify Search Console + Bing, submit `/sitemap.xml`, submit `/rss.xml` | Owner |
| P0 | Provide contact email, legal identity and review | Owner |
| P1 | Use Search Console queries/CTR to pick the next 3 guides and any title rewrites | Owner + editorial |
| P1 | Add theme-specific intent pages only where the preset genuinely differs (avoid doorway pages) | Engineering |
| P1 | Add batch image compression/ZIP when codec licensing is approved | Engineering + owner |
| P2 | HEIC/AVIF batch conversion, IndexedDB handoff, calculator extras | Engineering |
| P2 | Manual screen-reader and physical-device checks | QA |

## 4. Verification for this audit

- Unit: 26 files, 215 assertions.
- Chromium E2E: 242 passed.
- Accessibility: 52 axe checks, serious/critical = 0.
- Cross-browser smoke: 22 passed, 3 skipped (offline on non-Chromium).
- Build: 58 pages, 54 indexable URLs; `seo:lint`, `check:links`, `check:sitemap`, `check:host`, `check:ads` pass.
- Lighthouse: thresholds passed; accessibility 100 on the measured tool and guide pages.
- Browser tests now run against the built `dist/` through `scripts/serve-dist.mjs`, so they exercise the same static files that deploy.

## 5. Limits of this report

- No live traffic, ranking, CTR or Core Web Vitals field data was available.
- Lighthouse is synthetic and local; field data requires deployment and real visits.
- Manual screen-reader, physical QR scan and real iOS/Android device checks are still unverified.
- App listings, ads, analytics vendor and legal identity are owner decisions, not code tasks.
