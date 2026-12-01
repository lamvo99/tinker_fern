# Implementation decisions

Recorded conflicts and engineering decisions. Documentation remains the source of truth; these notes explain where a specific requirement or environment forced a concrete choice.

## D-001 — npm instead of pnpm

`docs/03-architecture/ARCHITECTURE.md` and `docs/05-quality/TEST_STRATEGY.md` specify pnpm. pnpm is not installed in the environment and corepack is not configured.

Decision: use npm 10 with an exact `package-lock.json`. All documented commands exist as npm scripts with equivalent names (`lint`, `format:check`, `typecheck`, `test:unit`, `test:e2e`, `test:a11y`, `build`, `preview`). No quality gate depends on the package manager.

## D-002 — Seven categories instead of five

`docs/02-design/UI_UX_SPEC.md` lists five browse categories (Image, Text & Data, Generators, Calculators, Color & Design). `docs/04-tools/TOOL_CATALOG.md` assigns tools to seven labels, including Developer and Security.

Decision: use the seven catalog categories because they are the more specific requirement. The home page shows all seven, and Tools index filters use the same set. Product grouping remains compatible with the five-category description.

## D-003 — No published app pages

The docs require About/Apps content only with verified identity, features, screenshots, platform requirements and official download URLs. None of that metadata was supplied.

Decision: `/apps` publishes an honest directory-status page; no `/apps/:slug` page is generated because `VERIFIED_APPS` is empty. The route template exists and publishes automatically when a verified entry is added. No placeholders, ratings, prices or links were invented. This is a documented release blocker for the app section, not for the tools.

## D-004 — Canonical site URL and release gate

The owner supplied the canonical origin `https://tinkerfern.work`.

Decision: default `SITE_URL` to `https://tinkerfern.work` so canonical/sitemap generation uses the production host, and keep `npm run release:check` for values that remain owner-supplied (monitored contact email, operator/legal details) and for leftover placeholder or old-brand strings. The static build itself is allowed to build without a contact email so the project can be reviewed; release approval remains blocked by the check.

## D-005 — Canonical URLs without trailing slash

Astro’s static routing produced `/tools/` internally while internal links use `/tools`.

Decision: canonical URLs strip the trailing slash (except the root), and `@astrojs/sitemap` is serialized to match. This keeps canonical, internal links and sitemap consistent. Hosts should serve both forms or redirect one to the other.

## D-006 — CSP allows inline scripts and styles

The pre-paint theme initialization script and JSON-LD blocks are inline by design; hashing every JSON-LD block per page would make header maintenance fragile. Astro also inlines small styles.

Decision: ship a CSP template in `public/_headers` with `script-src 'self' 'unsafe-inline'`, `style-src 'self' 'unsafe-inline'`, no `unsafe-eval`, `object-src 'none'`, `frame-ancestors 'none'`, and `connect-src 'self'`. Residual risk is accepted because there is no user HTML rendering, no third-party script and no dynamic script injection; all user content is inserted with `textContent`. The exception is documented in the QA/release reports.

## D-007 — Diff library and worker

The docs allow “Myers or approved tested library”. Implementing and maintaining a correct Myers implementation was unnecessary risk.

Decision: use `diff` (jsdiff, BSD-3-Clause) `diffArrays` for minimal line-level diffs, wrapped in tested logic. Inputs above 40 KB combined run in a module Web Worker; results above 500 KiB per side are rejected before processing. jsdiff is bundled only into the diff tool chunk.

## D-008 — QR rendering

`qrcode` is used only to compute the QR matrix. SVG output is constructed from numeric module coordinates, never by injecting a library string or user input into HTML. PNG is drawn module-by-module on canvas. Preview uses an object URL and is revoked on regenerate/reset.

## D-009 — Date difference semantics

The spec asks for absolute days by default, optional signed direction, and an inclusive/exclusive explanation.

Decision: the primary result is the absolute exclusive difference; the detail line shows signed days and an inclusive count (absolute + 1). Month arithmetic clamps to the last valid day. All math uses UTC date parts.

## D-010 — Image limits and transparency

Docs specify 20 MiB input, 8192 px maximum edge and 40 MP area.

Decision: enforce all three (20 MiB before decode, 80 MP decode guard, 8192 px / 40 MP output guard). JPEG output always exposes and applies an explicit background color; transparency is never flattened silently. Animated PNG/WebP are rejected by chunk detection in addition to SVG/GIF rejection by signature. Output MIME is verified against `Blob.type`.

## D-011 — Search indexing

`/search` is client-rendered from a build-time index, marked `noindex`, excluded from the sitemap and disallowed in robots.txt. Query text is inserted with `textContent`; the URL parameter is length-limited and never echoed as HTML.

## D-012 — Offline strategy

Service worker uses network-first for navigations with cache fallback, and cache-first for same-origin scripts/styles/images/fonts. The offline page is the navigation fallback for uncached routes. Caches are versioned (`tinkerfern-shell-v2`, `tinkerfern-runtime-v2`), obsolete caches are deleted on activation, and user files/blobs are never cached. Update banner appears when a new worker is waiting; activation happens on reload to avoid interrupting an active task.

## D-013 — Analytics

No analytics vendor is configured. No events are sent. The documented event allowlist remains a future decision requiring privacy review; nothing was added silently.

## D-014 — App CTA on tool pages

The UI spec allows a contextual app CTA only when a verified app expands the workflow. Because no app is verified, no CTA is rendered. The space is used for related tools instead.

## D-015 — QR physical scan verification

No physical scanner or distinct device was available in this environment. Matrix generation, contrast gating, PNG/SVG output and file validity are tested; a physical scan remains a manual release step and is marked NOT VERIFIED rather than assumed.

## D-016 — Canonical origin propagation

Astro's sitemap integration reads `process.env.SITE_URL`, while page code reads `import.meta.env`. Vite only exposes `PUBLIC_` variables to `import.meta.env` by default, which would let the sitemap and canonical tags disagree when only `SITE_URL` is set.

Decision: `astro.config.mjs` injects `import.meta.env.SITE_URL` via Vite `define`, so one environment variable drives the canonical origin, Open Graph URLs, robots sitemap reference and sitemap generator consistently. A synthetic production build (`SITE_URL=https://example.com`) was verified to produce matching canonical and release-gate output.
