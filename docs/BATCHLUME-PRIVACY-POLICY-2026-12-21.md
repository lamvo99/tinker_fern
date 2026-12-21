# Batchlume Privacy Policy Page — Implementation Report

Date: 2026-12-21

## Public URL

- Requested public URL: `https://tinkerfern.work/privacy/batchlume`
- Canonical URL in the built page: `https://www.tinkerfern.work/privacy/batchlume`
- Route in the site: `/privacy/batchlume`
- Effective date shown on page: December 21, 2026
- Title: `Batchlume Privacy Policy | TinkerFern`
- Indexable and included in `sitemap.xml` (107 indexable URLs)
- No authentication, preview mode or client-side gating; static HTTP 200

**Canonical-host discrepancy:** the task requested canonical `https://tinkerfern.work/privacy/batchlume`. The existing TinkerFern repository and live Vercel deployment canonicalise the apex host with a 308 redirect to `https://www.tinkerfern.work`; all site checks (`seo-lint`, `check-sitemap`, `check-host`) require and verify `www.tinkerfern.work`. The new page therefore uses the established canonical `https://www.tinkerfern.work/privacy/batchlume`, while `https://tinkerfern.work/privacy/batchlume` redirects normally to it. Flipping only this page to an apex canonical would produce a canonical pointing at a URL that redirects and would fail site validation; a site-wide apex switch requires changing the Vercel primary domain and SITE_URL together.

## Files created or modified

Created:

- `src/pages/privacy/batchlume.astro` — 13-section Privacy Policy page with TOC, responsive layout, WebPage + BreadcrumbList + SoftwareApplication JSON-LD and conditional `PUBLIC_CONTACT_EMAIL` link
- `tests/e2e/batchlume-privacy.spec.ts` — route/metadata/section/TOC/structured-data/link/responsive checks
- `docs/BATCHLUME-PRIVACY-POLICY-2026-12-21.md` — this report

Modified:

- `src/pages/privacy.astro` — app-specific policies section links both Namerly and Batchlume
- `src/components/shell/Footer.astro` — adds `Batchlume privacy` footer link
- `src/pages/sitemap.xml.ts` — adds `/privacy/batchlume`, lastmod `2026-12-21`
- `tests/e2e/seo.spec.ts` — adds route to core metadata checks and sitemap assertion
- `tests/e2e/a11y.spec.ts` — includes `/privacy/batchlume` in axe routes
- `tests/e2e/runtime.spec.ts` — includes route in runtime health loop
- `tests/e2e/responsive.spec.ts` — includes route in responsive/screenshot core routes
- `docs/SITE-MAP.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `docs/audit-log.md`, `docs/OWNER-TODO.md` — site map, batch log and contact-email blocker note

No CMS, backend, database, authentication, new dependency or unrelated architecture change was introduced.

## Privacy implementation findings (Batchlume source audit)

Inspected `F:\Application\pixora` (`pubspec.yaml`, `lib/`, `windows/runner/pixora_native.cpp`, `docs/PRIVACY_SECURITY_AUDIT.md`, `docs/STORE_INTEGRATION_AUDIT.md`, `docs/PRODUCTION_READINESS_REPORT.md`, `docs/RELEASE_BLOCKERS.md`, `docs/user/PRIVACY.md`):

- **Identity:** Batchlume — Batch Image Studio 1.1.0 (build 2), Windows 10/11 x64; publisher `XingZhuang`; package identity `XingZhuang.Batchlume`; app Store ID `9N7DW44S6H13`; optional add-on product ID `Batchlume.Pro.Lifetime`.
- **Image processing is local:** Dart `package:image` isolates process decode/transform/encode; Windows Imaging Component supplies local thumbnails/basic image properties; Flutter text engine rasterises text watermarks. Source files are read-only; outputs use `.batchlume-*` temp files with verification before final rename; a queued source path is never overwritten.
- **Local storage:** SQLite database keeps `pixora.db` filename under `%APPDATA%\Batchlume\Batchlume`; stores settings, custom presets, batch history (Free 20 / Pro 500 records), Watch Folder rules, migration marker and licence verification flag/timestamp; no image pixel content stored there. Legacy `%APPDATA%\Pixora\Pixora` and `%APPDATA%\com.pixora\pixora` data is copy-only migrated; differing conflicts preserved under `legacy-conflicts\`.
- **Logs and diagnostics:** local logs under `logs\` rotate by size (2 MiB per file, current plus up to three rotated files). Log entries can include file names, output paths, exception text and stack traces in error entries, but not image pixel data. Logs are not automatically uploaded. No analytics, telemetry, crash-reporting or advertising SDK is present. The `logRetentionDays` setting field exists in the settings model but has no enforcement logic, so the policy does not claim time-based log expiry.
- **Network:** no backend/cloud/upload API. The only network-capable path is the native `Windows.Services.Store` bridge (`GetAssociatedStoreProductsAsync`, `GetUserCollectionAsync`, `RequestPurchaseAsync`) for optional Pro product query, purchase and entitlement checks; it re-queries ownership after purchase and never receives payment-card details. Microsoft handles Store transactions under its Privacy Statement.
- **Offline licence behaviour:** a Store-verified Pro entitlement is cached locally as a flag and timestamp and may be used offline for up to 30 days; Free features work without network or Store availability.
- **Watch Folder/CLI:** both reuse the same local pipeline and licence cache; they process only local paths chosen by the user and upload nothing.
- **Deletion/uninstall:** History Clear removes batch history/items without touching images; app data under `%APPDATA%\Batchlume\Batchlume` may remain after uninstall and must be deleted manually for a clean reset.

## Unverified statements / missing information

- **Privacy contact address:** `PUBLIC_CONTACT_EMAIL` is not set in the current build. No email was invented; the policy links to `/contact` for available contact options and renders a `mailto:` link only if a validated address is configured at build time. This is an unresolved publication requirement for Store support/privacy contact metadata.
- **Batchlume Store readiness:** Batchlume's own `docs/RELEASE_BLOCKERS.md` records external blockers: Partner Center app association for `9N7DW44S6H13`, configuring/publishing Durable Add-on `Batchlume.Pro.Lifetime`, trusted Store signing (local MSIX dev-signed with untrusted root), elevated WACK, Store listing assets/support URL/age rating/trademark clearance and real Store purchase testing. The privacy page itself is suitable as the Privacy Policy URL once live, but the app is not yet Store-approved/publishable until those owner actions are done.
- **Publisher legal identity:** only publisher display name `XingZhuang` and package publisher DN are verified in source/docs; no separate legal entity/address was supplied, so none was invented.
- No unsupported analytics, crash-reporting, cloud, retention-period or payment claims were added.

## Validation executed

| Check | Command | Result |
| --- | --- | --- |
| Type check | `npm run typecheck` | Pass — 275 files, 0 errors, 0 warnings, 2 existing hints (`scripts/lighthouse.mjs`, `src/lib/download.ts`) |
| Lint | `npm run lint` | Pass |
| Build | `npm run build` | Pass — 110 static pages, 107 indexable URLs |
| SEO lint | `npm run seo:lint` | Pass — 110 pages, canonical host `www.tinkerfern.work` |
| Internal links | `npm run check:links` | Pass — 110 HTML files, no broken links, inbound minimum met |
| Sitemap | `npm run check:sitemap` | Pass — 107 indexable URLs incl. `/privacy/batchlume` |
| Host check | `npm run check:host` | Pass — canonical host `www.tinkerfern.work` |
| Ads check | `npm run check:ads` | Pass (`ADS_ENABLED=false`) |
| New E2E | `npx playwright test tests/e2e/batchlume-privacy.spec.ts --project=chromium` | Pass — 5/5 |
| SEO E2E | `npx playwright test tests/e2e/seo.spec.ts --project=chromium` | Pass — 9/9 (including new route metadata/sitemap) |
| Accessibility | targeted `tests/e2e/a11y.spec.ts` for `/privacy` and `/privacy/batchlume` | Pass — 2/2, no serious/critical axe violations |
| Local browser checks | route, TOC links, metadata, responsive 320/390/768/1366/1920 | Pass |

Local build check confirmed in `dist/privacy/batchlume/index.html`:

- `<title>Batchlume Privacy Policy | TinkerFern</title>`
- meta description length 145 (within 110–160)
- `<link rel="canonical" href="https://www.tinkerfern.work/privacy/batchlume">`
- `index, follow, max-image-preview:large` robots
- one H1; 13 policy section IDs; sitemap contains `/privacy/batchlume</loc>`

## Partner Center readiness

The privacy policy page content and URL structure are ready to serve as the Batchlume Privacy Policy URL. It is **not yet claimed live** until the commit is pushed/deployed and `https://tinkerfern.work/privacy/batchlume` (redirecting to `https://www.tinkerfern.work/privacy/batchlume`) is verified publicly. Partner Center submission itself remains blocked by the missing monitored privacy/support contact (`PUBLIC_CONTACT_EMAIL`), Store add-on publication/association, trusted signing/WACK and owner listing metadata per Batchlume's release blockers.
