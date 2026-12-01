# Master Product Requirements Document

## 1. Product definition
TinkerFern is a simple, useful, privacy-friendly online tools site for creators, makers and everyday digital work. It offers practical free browser tools, educational guides and a curated directory of desktop/mobile apps. The platform is a discovery and acquisition asset for the user's independent software ecosystem (including Pixora and Namerly), while remaining useful without installing an app.

## 2. North-star principles
1. **No custom backend:** static pages and client-side processing; no database, account system or upload API.
2. **Useful first:** each tool must complete its advertised task in the browser, not act as a teaser.
3. **Privacy by architecture:** files remain in browser memory unless the user explicitly exports them; no hidden upload.
4. **Searchable:** each meaningful tool/category/guide has a crawlable canonical URL and static HTML content.
5. **Fast and accessible:** prioritize low-end Windows laptops and mid-range Android devices; no unnecessary animation or giant bundles.
6. **Expandable:** adding a tool should mostly mean adding a registry entry, a tool module, tests and content.
7. **Honest conversion:** promote a related app only when it solves a deeper/recurring workflow.

## 3. Business outcomes
- Acquire relevant organic visitors through task-specific tools and guides.
- Build returning use through favorites, recent tools and installable PWA.
- Convert a subset to app detail pages and verified official download destinations.
- Establish a parent studio/platform brand independent of aquarium brands.
- Keep operating costs low and avoid backend maintenance.

## 4. Target users
### P1 Digital creators
YouTubers, bloggers, social media creators and designers who resize, compress, convert and prepare assets.
### P2 Indie makers and small businesses
People naming apps/products, generating icons/QR codes, formatting data and preparing simple brand assets.
### P3 Everyday productivity users
Office workers, students and general users needing quick text, date, unit and data utilities.

## 5. MVP scope
### Site pages
Home, Tools index, Category index/detail, Tool detail, Guides index/detail, Apps index/detail, About, Privacy, Terms, Contact/feedback instructions, 404, offline fallback.
### MVP tools (15)
1. JSON Formatter & Validator
2. Text Toolkit
3. Text Diff Checker
4. Base64 Encoder/Decoder
5. QR Code Generator
6. Password Generator
7. UUID Generator
8. Color Palette Generator
9. Color Converter
10. Percentage Calculator
11. Date Calculator
12. Unit Converter
13. Image Compressor
14. Image Resizer
15. Image Format Converter

## 6. Out of scope for MVP
- Accounts, login, sync, cloud history, collaboration.
- Server-side file processing, file upload/storage, API proxy.
- AI generation requiring external API or bundled large model.
- Live domain availability, live exchange rates, real-time weather or any data requiring backend/API.
- Paid subscriptions, payment processing, advertising integration.
- User-generated public content or hosted share links.
- SEO doorway pages, auto-generated thin pages, fabricated traffic claims.

## 7. Success metrics
Track in aggregate if analytics is enabled; otherwise use Search Console and platform download data.
- Search impressions/clicks by URL and query.
- Tool start and successful completion events (privacy-preserving, no input/output payloads).
- Tool error rate and time-to-completion.
- Related app CTA click-through rate.
- PWA install prompt acceptance (if measurable locally).
- Core Web Vitals and accessibility defects.
Do not set arbitrary traffic targets before 4–8 weeks of baseline data. Define first targets after baseline.

## 8. Product requirements
- Every page has a unique title, description, canonical URL, H1 and crawlable internal links.
- Every tool has input validation, useful empty/error/success states, reset, and output actions.
- All processing is client-side; network audit must confirm no user file/data request leaves the browser.
- UI works at 320px mobile width and at desktop widths from 1024px upward.
- Keyboard-only usage is supported for all interactive elements.
- User preferences are optional and stored locally; app remains usable if storage is unavailable.
- PWA install and offline cache are progressive enhancements, not blockers for normal web use.

## 9. Non-functional requirements
- Static build; no runtime server functions or server dependencies.
- Target Core Web Vitals at 75th percentile: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.
- Baseline Lighthouse target: Performance >= 90, Accessibility >= 95, Best Practices >= 95, SEO >= 95 on representative routes; investigate rather than game scores.
- Main bundle and per-tool bundle budgets defined in `03-architecture/PERFORMANCE_BUDGETS.md`.
- WCAG 2.2 AA design and test target.
- Dependencies pinned and reviewed; no abandoned or unmaintained library without explicit risk acceptance.

## 10. Assumptions / TBD
- Brand/domain are not selected; use `SITE_NAME`, `SITE_URL`, `STUDIO_NAME` environment/config constants.
- Pixora and Namerly app metadata/download URLs will be supplied before app pages publish.
- Initial site language English; Vietnamese may be added later with proper localized URLs and translated content.
- No analytics vendor selected. Default configuration must be privacy-minimal and not send tool inputs.
