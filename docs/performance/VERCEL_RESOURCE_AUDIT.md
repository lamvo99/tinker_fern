# TinkerFern — Vercel Resource Audit

**Audit date:** 28 December 2026  
**Site:** TinkerFern  
**Repository:** `F:\Application\utility_platform`  
**Git remote:** `https://github.com/lamvo99/tinker_fern.git`  
**Working branch for this audit:** `feat/vercel-resource-optimization` (created locally from `main`; repository has no `develop` branch and uses `main` as its only permanent branch)  
**Local base commit:** `3e29940` (`docs: record Batchlume launch live verification`)  
**Production domain:** `https://www.tinkerfern.work` (apex `https://tinkerfern.work` returns 308 to `www`)  
**Consolidated two-site overview:** `docs/performance/VERCEL_MULTI_WEBSITE_RESOURCE_OVERVIEW.md`

## 1. Access and measurement limitations

The audit attempted the available Vercel paths without changing DNS, plans or production deployments:

- Vercel CLI 69.10.0 (`npx --yes vercel@latest`) is available and authenticated as user `lam82625-5100`.
- The authenticated account's only visible team is `xing-zhuang` (`team_iYt0uAlfXcNpMG1y63JTAQ4G`), plan **hobby**.
- `vercel projects ls` and `GET https://api.vercel.com/v9/projects` return only `bio-terra-lab` (`prj_lnAUA9Rs5crGwqd99BNZPPi0YZ0I`). Neither TinkerFern nor AquaMind is visible to this Vercel credential.
- A browser dashboard attempt could not complete (`browser.tabs.open` failed before navigation); no dashboard session was usable.

**Consequence:** project-level Vercel usage metrics for TinkerFern (Fluid Active CPU, function invocations, Fast Origin Transfer, Deployment Storage, Edge Requests, Image Optimization, build minutes) could **not** be retrieved. They are recorded as unavailable rather than invented. The user-provided team/reference incident numbers belong to AquaMind and are not attributed to TinkerFern.

No Vercel plan change, DNS change or production deployment was performed.

## 2. Project identity and architecture

| Field | Verified value |
| --- | --- |
| Framework | Astro `5.16.5` |
| Output mode | `output: 'static'` in `astro.config.mjs` |
| Adapter / SSR runtime | None |
| Server routes | None (`src/pages` contains no API/server-action route; only build-time endpoint modules) |
| Middleware / Edge Functions | None in repository or `vercel.json` |
| Image Optimization | Browser/client-side tools; no `next/image` or Vercel Image Optimization API |
| Hosting | Vercel static deployment (`Server: Vercel`, `X-Vercel-Cache` present on live responses) |
| Vercel project name / ID | Not visible to the authenticated Vercel account — unavailable |
| Production deployment ID / commit | Dashboard access unavailable; local `main` is `3e29940` |
| Build output | 111 HTML pages, 108 indexable URLs, 81 generated `/og/*.png` images |

### Build-time endpoint modules

These files have a `.ts` extension but are prerendered to static files during `astro build`; they do not create runtime serverless functions in a static Astro deployment:

| File | Built artifact | Runtime CPU |
| --- | --- | ---: |
| `src/pages/robots.txt.ts` | `dist/robots.txt` | None |
| `src/pages/rss.xml.ts` | `dist/rss.xml` | None |
| `src/pages/sitemap.xml.ts` | `dist/sitemap.xml` | None |
| `src/pages/og/[slug].png.ts` | 81 static PNGs in `dist/og/` via build-time `sharp` | None after build |

The 81 OG images do consume **build CPU**, not Fluid Active CPU. `vercel.json` contains only `trailingSlash`, one trailing-slash redirect and response headers.

## 3. Observed live behavior (28 December 2026)

| URL | Observed response | Cache behavior | Evidence of serverless execution |
| --- | --- | --- | --- |
| `/` | 200, `text/html`, 61,696 bytes | `Cache-Control: public, max-age=0, must-revalidate`; `X-Vercel-Cache: HIT`; `Age: 242650` | None observed; static edge cache |
| `/tools/favicon-generator` | 200, `text/html`, 33,933 bytes | `max-age=0, must-revalidate`; `X-Vercel-Cache: HIT`; `Age: 8917` | None observed |
| `/namerly/01-simple-batch-renaming-1600.webp` | 200, `image/webp`, 41,612 bytes | `max-age=0, must-revalidate`; `X-Vercel-Cache: MISS` before this audit's header change | Static asset; no long-lived cache header in `vercel.json` before this audit |
| `/batchlume/01-dashboard-1584.avif` | 200, `image/avif`, 30,024 bytes | `max-age=0, must-revalidate`; `X-Vercel-Cache: HIT`; `Age: 259759` | Static asset; no long-lived cache header before this audit |
| `/og/guide-introducing-batchlume-batch-image-studio.png` | 200, `image/png`, 75,057 bytes | `max-age=0, must-revalidate`; cache MISS | Static build artifact; no long-lived cache header before this audit |
| `/sitemap.xml` | 200, `application/xml`, 28,585 bytes | `max-age=0, must-revalidate`; cache MISS | Static build artifact |
| `/rss.xml` | 200, `application/rss+xml`, 16,677 bytes | `Cache-Control: public, max-age=3600` | Static build artifact |

Apex `https://tinkerfern.work/*` redirects 308 to `https://www.tinkerfern.work/*` (existing behavior; unchanged).

## 4. CPU route/function assessment

| Rank | Function/Route | Invocations / CPU | Root cause | Verdict |
| --- | --- | --- | --- | --- |
| — | No runtime serverless functions or edge functions identified | N/A | Static Astro output; no adapter, middleware, API routes, ISR, SSR or server actions | **No runtime Fluid Active CPU path identified in code** |
| — | Build-time OG generation (`src/pages/og/[slug].png.ts`) | Build phase only; 81 sharp renders | Static HTML/OG generation consumes build minutes, not Fluid Active CPU | Preventive note only |

Because the site is static, TinkerFern cannot explain a 3h49m Fluid Active CPU total from its own runtime. If the shared team/account shows high Fluid Active CPU, attribution must be checked against AquaMind or any other project/account activity, and the dashboard metrics must be retrieved with credentials that can see each project. This is not a claim that dashboard usage was zero; it is a code-verified statement that no runtime function exists in the TinkerFern deployment configuration.

## 5. Traffic, bots and public endpoints

- All public pages/images are static CDN assets; crawlers and bots cannot trigger application code execution from TinkerFern.
- There are no write APIs, webhooks, auth endpoints, middleware redirects beyond Vercel's static redirect config or background jobs.
- Client-side tools (image, PDF, text, data) execute in the visitor's browser and do not send file contents to the server.
- The service worker (`public/sw.js`) is a static file; it adds client caching only.
- No crawler blocking or SEO changes were made.

## 6. Caching and delivery findings

Before this audit's change, Vercel served `/namerly/*`, `/batchlume/*`, `/og/*` and `/sitemap.xml` with `Cache-Control: public, max-age=0, must-revalidate`. This does not consume Fluid Active CPU on a static host, but it causes avoidable edge/cache revalidation checks and origin fetches, which can contribute to Edge Requests and Fast Origin Transfer over time.

**Implemented prevention (see optimization report):** explicit long-lived cache headers in `vercel.json` for versioned/static image directories, generated OG images and the static sitemap. No HTML caching was made immutable. No production behavior was deployed by this audit.

## 7. Hosting and plan assessment

| Question | Finding |
| --- | --- |
| Can Hobby support observed workload? | Likely yes for a static Astro site with no functions; usage metrics must be confirmed in the owning Vercel account because the current CLI token cannot see the project. |
| Is Pro justified? | No evidence from this repo; static delivery does not use Fluid Active CPU. Shared-account usage should first be attributed correctly to AquaMind/other projects. |
| Is CPU caused by code inefficiency? | No runtime server-side code exists in TinkerFern. Only build-time OG generation consumes build CPU. |
| Would VPS provide meaningful cost advantage? | No evidence; static Vercel delivery is already low-complexity and fixed-cost on Hobby. |
| Would Cloudflare cache reduce origin workload? | Not needed for static CDN assets; could be considered only if Fast Origin Transfer/Edge Requests become a measured issue. |
| Architectural reason to remain on Vercel? | Static deploy workflow, existing Git integration, and no server maintenance. |

**Recommendation:** keep TinkerFern on Hobby while it remains static; retrieve owning-project usage before any plan decision; do not migrate to VPS. Prune old deployments/artifacts if shared Deployment Storage approaches the team limit (deployment retention is an account/project setting and requires owner authorization).

## 8. Unresolved / access limitations

- Project-level Vercel usage metrics, project ID, deployment list and Preview deployment URL are unavailable with the authenticated CLI token (`lam82625-5100` / `xing-zhuang` sees only `bio-terra-lab`).
- No Preview deployment could be created/verified without the TinkerFern Vercel project link or credentials.
- Baseline/post-change production CPU validation is blocked until an owner with Vercel project access supplies (or authorizes) dashboard/API access.
- Existing uncommitted TinkerFern feature work from the prior Favicon/Search task is preserved in the working tree and was not committed into this Vercel audit branch.
