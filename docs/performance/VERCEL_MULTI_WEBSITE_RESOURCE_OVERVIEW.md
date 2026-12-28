# Vercel Multi-Website Resource Overview

**Audit date:** 28 December 2026  
**Scope:** AquaMind (`https://www.aquamind.life`) and TinkerFern (`https://www.tinkerfern.work`)  
**Shared docs location:** `F:\Application\utility_platform\docs\performance\VERCEL_MULTI_WEBSITE_RESOURCE_OVERVIEW.md`

## 1. Bottom line

| Site | Stack / Vercel runtime shape | Runtime Fluid Active CPU exposure | Primary code finding | Change in working tree |
| --- | --- | --- | --- | --- |
| **AquaMind** | Next.js 15.5.22 App Router + Sanity CMS; ISR, dynamic routes, API route handlers, middleware, ImageResponse OG routes | **Real runtime surface** | Query-state URLs forced dynamic server renders for listings, `/posts`, `/videos`, `/tools/compatibility-checker`; `/compare` was dynamic; repeated Sanity reads were uncached; `/api/comments` and `/api/search` had weak/no reusable cache; `/posts` shipped ~1.23 MB of body text | Static/ISR shells + client URL state; shared Sanity Data Cache with webhook tag invalidation; cached comments/counts/search corpus; CDN TTL increases; static `/compare` + cached `/api/compare`; newsletter rate limit; post payload trimming |
| **TinkerFern** | Astro 5.16.5 `output: 'static'`, no adapter, no server routes, no middleware, no ISR; static assets and build-time OG images | **No runtime serverless/edge code path identified** | Static CDN already serves pages/assets with `X-Vercel-Cache: HIT`; image/OG/sitemap paths lacked long-lived browser/CDN cache headers in `vercel.json` (revalidation overhead) | Added explicit cache headers in `vercel.json` for static `/batchlume/*`, `/namerly/*`, `/icons/*`, `/og/*`, and `/sitemap.xml`; preserved HTML revalidation/security headers |

**Most important attribution conclusion:** the user-provided reference incident numbers (≈3 h 49 m / 4 h Fluid Active CPU, 5.81 GB / 10 GB Fast Origin Transfer, 4.52 GB / 10 GB Deployment Storage on a shared team view) cannot be explained by TinkerFern's runtime because TinkerFern has no runtime serverless functions, SSR adapter, middleware, API routes or server actions in its repository. AquaMind is the only audited site with server execution paths that can consume Fluid Active CPU. However, project-level Vercel usage for both sites was **not accessible** to the authenticated Vercel account, so this is a code/config attribution conclusion, not a verified per-project Vercel metric.

No plan upgrade, DNS change, VPS migration, production deployment, secret exposure or CMS mutation was performed.

## 2. Access and telemetry status

- Vercel CLI `69.10.0` is authenticated as user `lam82625-5100`.
- Only team visible: `xing-zhuang` (`team_iYt0uAlfXcNpMG1y63JTAQ4G`), plan **Hobby**.
- Only project visible: `bio-terra-lab` (`prj_lnAUA9Rs5crGwqd99BNZPPi0YZ0I`). Neither AquaMind nor TinkerFern appears in `vercel projects ls` / API project listing.
- Browser dashboard access could not be established during this audit.
- Neither target has a local `.vercel/project.json`; TinkerFern has `vercel.json`, AquaMind does not.

**Missing telemetry (both sites):** Fluid Active CPU by function/route, function invocations/duration, ISR reads/writes, Edge Requests, Fast Origin Transfer, Image Optimization, Build Minutes, Deployment Storage, preview deployments, log drains. Metrics below in the reports are **local measurements or live HTTP header observations**, not Vercel usage telemetry. Preview deployment verification is blocked for both sites until the owning Vercel project/team access is authorized; production deployment is explicitly out of scope without owner approval.

## 3. Evidence summary by site

### AquaMind

Detailed files:
- `F:\AquaMind\aqua_mind_blog\docs\performance\VERCEL_RESOURCE_AUDIT.md`
- `F:\AquaMind\aqua_mind_blog\docs\performance\VERCEL_CPU_OPTIMIZATION_REPORT.md`

Key verified facts:
- Live `https://www.aquamind.life` is served by Vercel (`Server: Vercel`).
- Live `/species?difficulty=Beginner` and `/tools/compatibility-checker?fish=test` returned `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate` with `X-Vercel-Cache: MISS` before fixes — direct evidence of forced per-request server rendering.
- Live `/api/search?q=test` and `/api/comments?post=…` returned `X-Vercel-Cache: MISS`; `/api/categories`, `/feed.xml`, `/llms.txt`, `/sw.js`, `/sitemap.xml` were cached/hit.
- Live `/opengraph-image`, `/posts/magnesium-in-reef-tank/opengraph-image`, and `/tools/og?title=…` already returned `Cache-Control: public, immutable, no-transform, max-age=31536000`, mostly HIT/REVALIDATED (Next `ImageResponse` default).
- Pre-fix local baseline (`reports/performance-baseline-local.json`, 5 requests/route, `http://localhost:3019`): `/posts` 1,230,988 bytes / 3,769.6 ms median; `/species` 1,235,035 bytes / 2,241.2 ms; `/species?difficulty=Beginner` 768,601 bytes / 686.5 ms; `/videos` 363.4 ms; `/videos?category=Planted` 315.1 ms; `/tools/compatibility-checker` 491.2 ms; `/compare?…` 400.3 ms; `/` 299.3 ms. These are local wall-clock values, not Fluid Active CPU.
- Working tree changes (AquaMind feature branch `feat/vercel-cpu-optimization`): static/ISR listings, `/posts`, `/videos`, `/tools/compatibility-checker`; static `/compare` shell + cached `/api/compare`; Sanity Data Cache `revalidate=3600` with tag invalidation; comments/counts/search corpus `unstable_cache` improvements; CDN cache headers for search/comments; newsletter rate limit; `bodyText` removal/reading-time computation for listing payloads; lightweight `getAllPostSlugs()`; middleware query-url `X-Robots-Tag: noindex, follow`.

### TinkerFern

Detailed files:
- `F:\Application\utility_platform\docs\performance\VERCEL_RESOURCE_AUDIT.md`
- `F:\Application\utility_platform\docs\performance\VERCEL_CPU_OPTIMIZATION_REPORT.md`

Key verified facts:
- `astro.config.mjs`: `output: 'static'`, no adapter/integrations; `src/pages` has only build-time endpoints (`robots.txt.ts`, `rss.xml.ts`, `sitemap.xml.ts`, `og/[slug].png.ts`) that produce static files in `dist/`; no `app/api` or server actions/middleware.
- Build output: **111 pages**, **108 indexable URLs**, **81 static `/og/*.png` images**; `dist/` = 310 files / 12,642,022 bytes; `public/` = 49 files / 1,196,609 bytes. `dist/robots.txt`, `dist/sitemap.xml`, `dist/rss.xml` exist. Build passes (`astro build`, exit 0 in validation).
- Live probes: `/` and `/tools/favicon-generator` returned `X-Vercel-Cache: HIT`; `/batchlume/01-dashboard-1584.avif` and `/namerly/...webp` were CDN-hit or missed but served with `Cache-Control: public, max-age=0, must-revalidate` before the config change; `/rss.xml` had `max-age=3600`; apex redirects 308 to `www` (unchanged).
- Change: `vercel.json` gained explicit cache headers for static media/OG/sitemap while leaving HTML pages `max-age=0, must-revalidate` and all existing security/redirect headers unchanged. This is a transfer/edge-revalidation optimization; **no runtime Fluid Active CPU reduction is claimed because no runtime CPU path exists in code**.

### Disposition of `F:\Web blog\blog_helios`

`F:\Web blog\blog_helios` is a separate Next.js 16.3.4 folder with no `.git` repository and no Vercel configuration at the time of discovery. It was not treated as either target site; no changes/deployments were made there. It does not explain the shared team's AquaMind/TinkerFern Vercel usage unless separately deployed under an inaccessible account.

## 4. Consolidated changes and safety notes

- **No plan changes, no production deployments, no DNS changes, no secret exposure, no CMS dataset mutations, no force-push/branch deletion.**
- AquaMind changes are on local feature branch `feat/vercel-cpu-optimization`; TinkerFern Vercel change is on local branch `feat/vercel-resource-optimization` (no `develop` branch exists; `main` is the permanent branch). Prior TinkerFern Dec 28 Favicon/Search/Image Studio feature work remains separate/uncommitted and was not mixed into the Vercel-doc/config commit.
- AquaMind pre-existing unrelated untracked files (`content-pipeline/`, `docs/content-pipeline/`, `docs/task/`, `report/*`, etc.) were preserved untouched.
- Both sites' preview verification is blocked by lack of authorized Vercel project association/access; production behavior after deployment remains to be validated by the owner in Vercel Observability.

## 5. Validation summary

_This section is synchronized with the per-site reports and final task record; see each site's report for full command output and post-change local benchmark details._

| Site | Build | Tests | Local behavior/headers | Preview | Production CPU telemetry |
| --- | --- | --- | --- | --- | --- |
| AquaMind | **PASS** — exit 0; 644/644 static pages; 636 static routes + 13 dynamic templates | Full suite **79 files / 938 tests passed** (`--testTimeout=30000 --maxWorkers=2`); `seo:check` 44/44 pass; focused 8-file batch 78/78 pass; typecheck pass | Local `next start` benchmark 14/14 HTTP 200 `x-nextjs-cache: HIT`; filtered-query `X-Robots-Tag` verified; API cache headers verified; `/posts` 1.23 MB → 178.6 KB | **Blocked** (no Vercel project access) | **Unavailable** (project not visible; no deploy) |
| TinkerFern | **PASS** — `astro build` exit 0; 111 pages / 81 OG PNGs; `dist/` 310 files / 12,642,022 bytes | Unit 279/280 pass + isolated timeout rerun 9/9 pass; typecheck pass (0 errors); lint pass; Playwright focused 22/22 pass; SEO/link/sitemap/host/ads checks pass | `vercel.json` valid JSON; header behavior requires Vercel deploy/local Vercel tooling | **Blocked** (no Vercel project access) | **Unavailable** (project not visible; no deploy) |

## 6. Hosting / plan recommendation

- **Keep both sites on Vercel Hobby while confirming the optimized build.** No code evidence supports upgrading to Pro or migrating to a VPS solely from this audit.
- **Attribute team usage first.** In the owning account, pull project-scoped usage for AquaMind and TinkerFern separately. TinkerFern is static and should not contribute Fluid Active CPU; its deployment storage/Fast Origin Transfer can be checked separately (deployment retention is a likely storage source).
- **AquaMind is the optimization focus:** validate the new static/ISR cache behavior and Sanity webhook invalidation in Preview/Production, then compare Fluid Active CPU/function duration before/after over at least 7 days. Only if measured usage still exceeds Hobby limits after these fixes should the owner evaluate Vercel Pro; a VPS adds operational cost and is not justified by current evidence. A CDN in front of Vercel does not remove Fluid Active CPU consumed by cache misses reaching AquaMind's functions unless caching is correctly configured and verified.
- **Deployment Storage:** 4.52 GB / 10 GB reference figure is unlikely to be caused by TinkerFern's 12.6 MB `dist/`; check retained deployments/build artifacts in the owning Vercel projects. Prune only with owner approval.
- **TinkerFern:** remain static; avoid adding an adapter/SSR/API/middleware without a new CPU budget review. Its new cache headers should be verified after the first authorized Preview/Production deploy.

## 7. Monitoring plan (owner-access dependent)

1. **Access:** add the agent/user to the AquaMind and TinkerFern Vercel teams or provide read-only usage exports; do not commit tokens. Record project IDs/team ownership in a secure internal location (not in these docs if sensitive).
2. **Baseline (before/after):** for Production and Preview separately, export daily: Fluid Active CPU, Function Invocations/Duration, ISR Reads/Writes, Edge Requests, Fast Origin Transfer, Image Optimization, Build Minutes, Deployment Storage.
3. **Route watch list for AquaMind:** `/posts`, `/posts/[slug]`, `/species` (and `/plants`, `/corals`, `/invertebrates`, `/equipment`, `/problems`), `/tools/compatibility-checker`, `/videos`, `/compare`, `/api/search`, `/api/comments`, `/api/compare`, `/api/categories`, `/api/newsletter`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, middleware.
4. **TinkerFern watch list:** overall Edge Requests / Fast Origin Transfer / Deployment Storage; confirm no function invocations appear for static routes; confirm new cache headers on `/namerly/*`, `/batchlume/*`, `/icons/*`, `/og/*`, `/sitemap.xml`.
5. **Alerts/regression:** threshold alerts in Vercel when access allows; run repository local scripts (`scripts/performance/audit-routes.mjs`, `scripts/performance/benchmark-routes.mjs` in AquaMind; TinkerFern `npm run check:links`, `check:sitemap`, `seo:lint`, unit/build) after route/config changes. Do not interpret local Lighthouse/build time as Fluid Active CPU.
6. **Webhook health:** confirm Sanity `/api/revalidate` calls succeed with valid secret; monitor stale-content incidents if webhook fails.
