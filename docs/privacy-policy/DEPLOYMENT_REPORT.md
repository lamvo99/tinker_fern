# Civimorph Privacy Policy — Deployment Report

- **Report date:** 2026-12-30
- **Policy version:** 1.0 (final), effective December 30, 2026
- **Primary URL:** https://www.tinkerfern.work/privacy/civimorph
- **Vietnamese URL:** https://www.tinkerfern.work/vi/privacy/civimorph
- **Website repository:** `F:\Application\utility_platform`, branch `main`
- **Policy/deployment commit:** `6b42e50` — `feat: finalize Civimorph privacy policy for production Google integrations` (pushed to `origin/main`; this report is added in the follow-up docs commit on `main`)
- **Deployed via:** existing Vercel integration on `lamvo99/tinker_fern` `main` (automatic deployment after push)
- **Game repo:** `F:\Application\nightside` (not committed/pushed by this task; current working tree contains the production integration/config/UI changes inspected for this audit)

## 1. What was deployed

Final English + Vietnamese policy, 32 sections each, on the existing TinkerFern Astro site:
- `src/data/civimorph-privacy-en.ts`, `src/data/civimorph-privacy-vi.ts` (final content, no draft/owner-confirmation labels)
- `src/data/civimorph-privacy.ts` (final metadata v1.0, effective 2026-12-30, status final)
- `src/components/legal/CivimorphPolicyLayout.astro` (draft banner/blockers removed; final metadata/ledes; no `Draft` schema status)
- `src/pages/privacy.astro` (final Civimorph policy description; removed “draft” statement)
- `tests/unit/civimorph-privacy.test.ts`, `tests/e2e/civimorph-privacy.spec.ts` (updated for final policy/current facts)
- Standalone HTML: `docs/privacy-policy/civimorph-privacy-policy.html` (also refreshed `docs/civimorph-privacy-policy.html` and the game-repo copy `docs/release/privacy/civimorph-privacy-policy.html`; the game-repo copy is outside git)
- Documentation: `docs/privacy-policy/PRIVACY_POLICY_FINAL.md`, `PRIVACY_POLICY_AUDIT.md`, `TECHNICAL_CLAIM_VERIFICATION.md`, `GOOGLE_PLAY_DATA_SAFETY_MAPPING.md`, `OWNER_DECISIONS_REQUIRED.md`, `DEPLOYMENT_REPORT.md`

Only policy-related files were staged/committed. Pre-existing modified QA screenshots, `QA_TEST_REPORT.md`, `docs/qa/vitals.json` and other unrelated working-tree changes were not included. No game source/UI/config was modified by this task beyond the earlier-set `core/app_config.gd` values already present in the inspected game state (current values verified: `PRIVACY_URL`, `SUPPORT_EMAIL`, `APP_NAME`, `PACKAGE_NAME`, etc.).

## 2. Pre-deployment verification (local)

| Check | Command | Result |
|---|---|---|
| Website production build | `npm run build` | **Passed** — 114 pages built; `/privacy/civimorph` and `/vi/privacy/civimorph` generated |
| TypeScript/Astro diagnostics | `npm run typecheck` | **Passed on final source** — 0 errors, 0 warnings, 2 pre-existing hints (`scripts/lighthouse.mjs` await hint; `src/lib/download.ts` deprecated `execCommand`) |
| Policy unit tests | `npx vitest run tests/unit/civimorph-privacy.test.ts` | **6/6 passed** — 32 sections EN/VI parity, no draft/placeholder markers, current Google services facts, accessible tables, link allowlist, canonical/hreflang |
| Policy E2E (Chromium) | `npx playwright test tests/e2e/civimorph-privacy.spec.ts --retries=0` | **13/13 passed** — SEO/canonical/hreflang/OG/schema, 32 headings, TOC anchors, language switch, print media, responsive 320–1920 no overflow, no popups, footer/privacy/sitemap discovery |
| Accessibility (axe) | `npx playwright test tests/e2e/a11y.spec.ts -g "privacy/civimorph" --retries=0` | **2/2 passed** — no serious/critical violations under WCAG 2 A/AA, 2.1 A/AA, 2.2 AA tags |
| SEO lint | `npm run seo:lint` | **Passed** — 117 pages, canonical host `www.tinkerfern.work` (3 expected noindex notes: `/404`, `/offline`, `/search`) |
| Link check | `npm run check:links` | **Passed** — 117 HTML files, no broken internal links, min inbound links satisfied |
| Sitemap check | `npm run check:sitemap` | **Passed** — 111 indexable URLs, lastmod/canonical match |
| ESLint / Prettier (changed/new files) | `npm run lint`; `npx prettier --check ...` | **Passed** for project lint and all changed/new policy files |
| Game pure-logic tests (current integrated repo) | `godot --headless --path . --script res://tests/run_tests.gd` | **Passed** — 12,669 checks, 0 errors (includes `test_release_configuration`, 20 Play Games achievement IDs, package/name, ads config, plugin files, strings/keys) |
| Android artifact inspection | `aapt2 dump badging build/civimorph-debug.apk`; merged debug manifest | **Verified** — package `com.xingzhuang.civimorph`, label `Civimorph`, versionName 2.0.0, allowBackup=false, permissions incl. network/vibrate/AD_ID/BILLING/AD_SERVICES/etc.; Play Games/AdMob/Billing plugins declared. **Debug** AdMob manifest app ID is test ID (expected with `android_export.cfg is_real=false`). No release AAB present. |

## 3. Live verification after Vercel deployment

Fetched from production (2026-12-30 after propagation):

| Check | EN `/privacy/civimorph` | VI `/vi/privacy/civimorph` |
|---|---|---|
| HTTP status over HTTPS | **200** | **200** |
| Title | `Civimorph Privacy Policy \| TinkerFern` (matches local build) | `Chính sách quyền riêng tư Civimorph \| TinkerFern` (matches local build) |
| Canonical | `https://www.tinkerfern.work/privacy/civimorph` | `https://www.tinkerfern.work/vi/privacy/civimorph` |
| hreflang alternates | `en`, `vi`, `x-default` present and correct | same |
| Meta description length | 140 chars (within 110–160) | 148 chars |
| Robots | `index, follow, max-image-preview:large` | same |
| Policy sections | **32** sections; IDs match local build; unique | **32** sections; IDs match local build; unique |
| Draft banner / draft labels | **none** | **none** |
| Placeholder/old-ID markers (`DRAFT — NOT READY`, `Owner confirmation required`, `TODO`, `PLACEHOLDER`, `example.com`, `com.example`, `ca-app-pub-XXXX`) | **none** | **none** |
| Google service disclosures | Google Play Games, Play Billing, AdMob, UMP present | present |
| Apex redirect | `https://tinkerfern.work/privacy/civimorph` → **308** → `https://www.tinkerfern.work/privacy/civimorph` | — |
| Sitemap | contains both URLs | — |
| `/privacy` page | links to `/privacy/civimorph` and no longer calls it a draft | — |

Live browser verification (Playwright Chromium against production URLs):
- EN: h1 “Civimorph Privacy Policy”, 32 sections, 32 TOC links, no draft banner; TOC click `#ump` updates hash and shows heading; language switch goes to `/vi/privacy/civimorph`; mobile 390px overflow = 0. VI: same with Vietnamese h1, switches back to `/privacy/civimorph`, overflow = 0.
- **Console/network note:** the live site produces a pre-existing site-wide console/network error because `https://www.tinkerfern.work/_vercel/insights/script.js` returns 404 and is refused as non-JS (BaseLayout loads the Vercel Web Analytics script on the production hostname; existing website privacy policy describes cookieless Vercel Web Analytics). This is not caused by the Civimorph policy content/assets and affects the site as configured; it requires enabling Vercel Web Analytics in the Vercel project/dashboard or a separate site-wide analytics decision, so it was not changed in this privacy-policy deployment. All policy page assets (CSS/JS modules/logo/icon) loaded; no missing policy content or broken policy page assets were observed.

## 4. Content/version comparison

- Live EN/VI HTML section IDs and titles match the local production `dist` build exactly (checked programmatically); live content was generated from commit `6b42e50`.
- `docs/privacy-policy/PRIVACY_POLICY_FINAL.md` was generated from the same built HTML (32 EN + 32 VI sections); standalone `docs/privacy-policy/civimorph-privacy-policy.html` is a self-contained inline-CSS copy of the final EN page with no scripts/external assets (internal links converted to absolute tinkerfern.work URLs).
- Local build `dist/privacy/civimorph/index.html` and `dist/vi/privacy/civimorph/index.html` are the source compared with live HTML.

## 5. Remaining publication/release blockers (honest status)

The policy page is **final and publicly live** for the current configured version. The following are **not done** and are detailed in `OWNER_DECISIONS_REQUIRED.md` / `TECHNICAL_CLAIM_VERIFICATION.md`:

1. **AdMob release app-ID config:** `addons/AdmobPlugin/android_export.cfg` has `is_real=false`; plugin export chooses manifest app ID using that flag, so a release export as configured would inject the **test** AdMob app ID instead of the real release app ID. Set `is_real=true` (or equivalent release config) before release export and verify the release merged manifest; debug test app ID currently present is expected for debug.
2. **Real-device runtime verification:** Play Games sign-in/cloud/achievements/conflict/delete, Billing purchase/acknowledge/restore/refund/pending/offline, AdMob rewards/interstitials/PG limits, UMP form/decline/failure/privacy options, and in-app browser/mail buttons are verified in code only — no real device/console tests were performed in this task.
3. **AdMob console/UMP messages/app-ads.txt:** publish GDPR message (EEA/UK/CH) and US states messages, PG content rating/blocking controls, test devices, verify `app-ads.txt` for the AdMob account; not verifiable from repo.
4. **Play Console/Billing:** create Play app/listing/target audience/content rating/Data safety, product `nightside_pro` + price + licence testers, upload keystore/Play App Signing, release AAB, closed testing; `docs/templates/store-listing-en.md` still contains outdated “Nightside” branding/text and should be updated before store submission.
5. **Legal/owner confirmations:** registered legal identity/address/jurisdiction and legal review; confirm `qingxun5201314@gmail.com` privacy inbox monitoring/SOP; EU/UK representative and DPO/Vietnam responsible-person assessments; Vietnam Law 91/2025 & Decree 356/2025 impact-assessment/cross-border dossiers (none claimed filed); target-market list/localizations.
6. **Pre-existing Vercel Web Analytics 404** on the live site (described in Section 3) remains a separate site-wide issue.

## 6. Deployment conclusion

- **Policy source/implementation committed and pushed:** `6b42e50`.
- **Public URLs:** `https://www.tinkerfern.work/privacy/civimorph` (EN) and `https://www.tinkerfern.work/vi/privacy/civimorph` (VI) are live, HTTPS, HTTP 200, indexable, canonical/hreflang correct, contain the complete final 32-section policy in both languages, no draft banner, no placeholder text, language switcher/TOC/mobile layouts verified.
- **No claim of Google Play release completion or legal compliance certification:** remaining owner/legal/device/console items are tracked above and in `OWNER_DECISIONS_REQUIRED.md`.
