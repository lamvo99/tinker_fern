# TinkerFern — Vercel CPU Optimization Report

**Date:** 28 December 2026  
**Branch:** `feat/vercel-resource-optimization` (local, from `main`; no `develop` exists)  
**Audit companion:** `docs/performance/VERCEL_RESOURCE_AUDIT.md`  
**Consolidated two-site overview:** `docs/performance/VERCEL_MULTI_WEBSITE_RESOURCE_OVERVIEW.md`

## 1. Executive summary

TinkerFern is a fully static Astro 5.16.5 site (`output: 'static'`, no adapter, no SSR, no API routes, no middleware, no ISR, no runtime image optimizer). The live site runs through Vercel's edge/CDN cache (`X-Vercel-Cache: HIT` observed on pages and assets). There is **no runtime serverless/edge code path in the repository that can consume Fluid Active CPU**.

The highest-impact finding is therefore attribution rather than code: the provided AquaMind reference incident (3h49m / 4h Fluid Active CPU, 5.81 GB / 10 GB Fast Origin Transfer, 4.52 GB / 10 GB Deployment Storage) cannot originate from TinkerFern's static runtime. AquaMind's Next.js + Sanity ISR/SSR/API architecture is the only one of the two websites with server execution paths.

Project usage metrics could not be independently verified because the authenticated Vercel CLI account (`lam82625-5100`, team `xing-zhuang`, Hobby) lists only `bio-terra-lab`; TinkerFern's Vercel project is not visible to that credential.

## 2. Finding register

| # | Finding | Evidence | Root cause | Status |
| --- | --- | --- | --- | --- |
| T1 | No runtime server functions in TinkerFern | `astro.config.mjs` (`output: 'static'`, no adapter); no `api/`, middleware, server actions; `vercel.json` has headers/redirect only; live responses show CDN cache | Static Astro build | Verified by code/config and live headers |
| T2 | Build-time OG endpoint is not runtime CPU | `src/pages/og/[slug].png.ts` + 81 built PNGs in `dist/og/`; all static endpoints exist in `dist/` | Build-time `sharp` generation | Verified; build phase only |
| T3 | Static image and OG responses had `max-age=0, must-revalidate` | Live probes: `/namerly/01-simple-batch-renaming-1600.webp`, `/batchlume/01-dashboard-1584.avif`, `/og/...png`, `/sitemap.xml` | No matching cache headers in `vercel.json` | **Implemented** cache headers |
| T4 | Public asset payload is small but uncached at browser for repeat views | `public/` 49 files / 1,196,609 bytes; `dist/` 310 files / 12,642,022 bytes | Static assets default revalidation | Mitigated by T3 header change |
| T5 | Vercel dashboard usage for TinkerFern unavailable | CLI whoami/projects output; Teams API shows only `xing-zhuang` Hobby | Credential lacks project visibility | **Unverified / access blocked** |

No TinkerFern route required code-level SSR removal: the code-level CPU work was already eliminated by the static architecture.

## 3. Implemented change

**File:** `vercel.json` (only Vercel configuration; no page/content/SEO source changed)

Added explicit response caching headers while preserving HTML revalidation and all existing security/redirect headers:

| Source pattern | New `Cache-Control` | Reason |
| --- | --- | --- |
| `/batchlume/(.*)` | `public, max-age=604800, stale-while-revalidate=86400` | Versioned/static article screenshots (28 AVIF/WebP files, 841,905 bytes) |
| `/namerly/(.*)` | `public, max-age=604800, stale-while-revalidate=86400` | Namerly product screenshots and icon; previously browser revalidated every time |
| `/icons/(.*)` | `public, max-age=604800, stale-while-revalidate=86400` | PWA icons (static assets) |
| `/og/(.*)` | `public, max-age=86400, stale-while-revalidate=86400` | Build-generated 1200×630 OG images |
| `/sitemap.xml` | `public, max-age=3600, stale-while-revalidate=86400` | Static build-generated sitemap; reduces unnecessary edge/origin refetches |
| `/_astro/(.*)` | Existing `public, max-age=31536000, immutable` | Unchanged |
| `/rss.xml`, `/sw.js`, `/manifest.webmanifest` | Existing headers | Unchanged |
| HTML pages (`/(.*)`) | No caching change; `max-age=0, must-revalidate` remains | Preserve fresh deployment content and SEO safety |

### Why this is safe

- Content, HTML, canonical URLs, sitemap contents, robots rules, service worker registration and security headers are unchanged.
- Static image paths are stable hashed/versioned or deploy-scoped; worst case is a stale image for the explicit TTL (7 days for media, 1 day for OG/sitemap) if an owner overwrites the same path without changing its name. Cache can be purged by a new deployment or a cache purge if needed.
- No runtime code, middleware, redirect, cookie, auth or private data is introduced.
- The change reduces Edge Requests/Fast Origin Transfer and edge revalidation work; it does **not** claim a Fluid Active CPU reduction because TinkerFern has no runtime Fluid Active CPU path to reduce.

**Expected impact:** small reduction in repeat-view origin fetches and transfer for images/OG/sitemap; zero expected change in Function Invocations/Fluid Active CPU. Exact byte/request savings require project dashboard access and production measurement; none are claimed as measured.

## 4. Validation

| Check | Result |
| --- | --- |
| `vercel.json` JSON parse | **Pass** — valid JSON after edit |
| Production build (`npm run build` / `astro build`) | **Pass** (exit 0) — 111 pages built in 205.69 s; 108 indexable URLs; 81 static `/og/*.png` images; `dist/` 310 files / 12,642,022 bytes |
| SEO lint (`npm run seo:lint`) | **Pass** — 111 pages, canonical host `www.tinkerfern.work`; noindex pages `/404.html`, `/offline`, `/search` excluded from sitemap |
| Link check (`npm run check:links`) | **Pass** — 111 HTML files, no broken internal links, minimum inbound links satisfied |
| Sitemap check (`npm run check:sitemap`) | **Pass** — 108 indexable URLs, lastmod present, canonicals match |
| Host check (`npm run check:host`) | **Pass** — canonical host `www.tinkerfern.work` |
| Ads readiness (`npm run check:ads`) | **Pass** — `ADS_ENABLED=false` |
| Unit tests / typecheck / lint | **See final validation record below** (performed against the same working tree; uncommitted prior feature work preserved) |
| Preview deployment | **Blocked** — no TinkerFern Vercel project link/credentials; no production deployment performed |
| Production CPU before/after | **Unverified** — dashboard project metrics inaccessible; no production deployment by this audit |

### Local validation record (28 December 2026)

- `node -e "JSON.parse(require('fs').readFileSync('vercel.json','utf8'))"` — pass (`vercel.json valid`).
- `npm run build` — pass, exit 0. Final log: `111 page(s) built in 205.69s`; static output confirmed in `dist/` (310 files, 12,642,022 bytes; 81 files under `dist/og`; `dist/robots.txt`, `dist/sitemap.xml`, `dist/rss.xml` present).
- `npm run seo:lint` — pass.
- `npm run check:links` — pass.
- `npm run check:sitemap` — pass.
- `npm run check:host` — pass.
- `npm run check:ads` — pass.
- `npm run typecheck` (`astro check`) — **PASS**, exit 0: 283 files, 0 errors, 0 warnings, 2 pre-existing hints (`scripts/lighthouse.mjs:99`, `src/lib/download.ts:60`).
- `npm run lint` (`eslint .`) — **PASS**, exit 0 (completed after the shared-machine load dropped; an earlier attempt timed out at 600 s while an unrelated Next build was saturating the CPU).
- `npm run test:unit` — **279/280 tests passed** in the loaded run; the only failure was `tests/unit/registry.test.ts > keeps tool modules free of network APIs` hitting Vitest's 5 s timeout while reading files under CPU contention. Isolated rerun `npx vitest run tests/unit/registry.test.ts --testTimeout=30000` — **9/9 passed**. The earlier intermittent `word-counter.test.ts` timing assertion passed in this run.
- Focused Playwright regression (`npx playwright test tests/e2e/favicon-generator.spec.ts tests/e2e/search.spec.ts tests/e2e/image-compressor.spec.ts`) — **22/22 passed** in 5.4 min (Chromium; covers 41-file iOS+Android ZIP, Windows/mascot icon ZIP, SVG favicon input, autocomplete keyboard/ARIA, result-kind icon/color classification, local background removal and batch processing).
- The working tree also contains the prior uncommitted Favicon/Search/Image Studio feature work; its focused Playwright suite was rerun separately and is not part of the Vercel `vercel.json`/docs commit. Headers added in `vercel.json` cannot be exercised by local `astro preview`/`serve-dist`; they require an authorized Vercel Preview/Production deploy for end-to-end header verification.

## 5. Hosting / cost recommendation (TinkerFern)

- **Stay on Vercel Hobby** while TinkerFern remains static. There is no code evidence requiring Vercel Pro, a VPS, Redis, or external caching.
- **Do not attribute shared team usage to TinkerFern** until the owning Vercel project is inspected. If Fluid Active CPU is high at team level, inspect AquaMind first; TinkerFern has no server runtime.
- **Deployment Storage:** `vercel.json`/repo size does not create 4.52 GB by itself (`dist/` is ~12.6 MB); old deployment retention/artifacts or another project likely contribute. Owner should review project deployment retention/pruning in Vercel; not changed here.
- **Cloudflare:** not justified for static TinkerFern; Vercel's CDN already serves `HIT` responses. Only reconsider if measured transfer/edge request costs grow.

## 6. Monitoring and remaining actions

1. With Vercel project access, record project-level usage for TinkerFern separately from AquaMind and shared team usage (daily for 7–14 days).
2. Verify the new cache headers after an authorized Preview/Production release (`curl -I` on `/namerly/...`, `/batchlume/...`, `/og/...`, `/sitemap.xml`).
3. Keep TinkerFern static: reject any future adapter/SSR/middleware/API addition unless an explicit feature requires it and a CPU budget is reviewed.
4. Keep OG generation at build time; avoid adding runtime `/og` routes.
5. Leave DNS, production deployment, plan tier and Vercel account settings untouched without owner approval.
