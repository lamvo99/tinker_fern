# AhaTrove Privacy Policy — Deployment Report

- **Date:** 2027-01-02
- **Policy version:** 1.1, effective 2027-01-02
- **App:** AhaTrove 2.3.0 (Android application ID `com.xingzhuang.aha_trove`; Windows 10/11 desktop), published by XingZhuang under TinkerFern
- **Canonical URL:** https://www.tinkerfern.work/privacy/ahatrove
- **Localized URLs (9 extra routes, 10 language pages cover all 12 app locales):**
  - https://www.tinkerfern.work/vi/privacy/ahatrove
  - https://www.tinkerfern.work/ko/privacy/ahatrove
  - https://www.tinkerfern.work/ja/privacy/ahatrove
  - https://www.tinkerfern.work/zh/privacy/ahatrove
  - https://www.tinkerfern.work/de/privacy/ahatrove
  - https://www.tinkerfern.work/pt/privacy/ahatrove (covers pt-BR and pt-PT)
  - https://www.tinkerfern.work/es/privacy/ahatrove (covers es-ES and es-MX)
  - https://www.tinkerfern.work/it/privacy/ahatrove
  - https://www.tinkerfern.work/fr/privacy/ahatrove
- **Website repository:** `F:\Application\utility_platform` (`lamvo99/tinker_fern`, branch `main`)
- **Policy commit:** `9cec957` — “Add 10-language AhaTrove privacy policy for 2.3.0” (pushed to `origin/main`; Vercel auto-deployed)

## 1. What was published

- English policy rewritten from the earlier 2.2.0 single-language page to cover AhaTrove 2.3.0 accurately:
  - local-only storage details (profiles, progress, journal/quiz results, preferences, parent PIN/recovery hashes, packs, backups),
  - no accounts, ads, analytics, tracking or crash-reporting SDKs,
  - Android `INTERNET` permission used only for the in-app Privacy Policy WebView opened from the PIN-protected Parent Corner and Google Play In-App Updates,
  - WebView restricted to TinkerFern pages; Vercel/TinkerFern standard request metadata; Windows WebView2; OS text-to-speech; permissions; backups/AES-256-GCM; retention/deletion; security; third parties (Google Play, Microsoft, Vercel/TinkerFern); privacy rights and support-email handling; policy changes; contact (`qingxun5201314@gmail.com`).
- Nine additional localized data modules (`src/data/ahatrove-privacy-{vi,ko,ja,zh,de,pt,es,it,fr}.ts`) with the same 15 section IDs and link sets.
- Shared metadata/layout: `src/data/ahatrove-privacy.ts`, `src/data/ahatrove-privacy-shared.ts`, `src/data/ahatrove-privacy-en.ts`, `src/components/legal/AhatrovePolicyLayout.astro`.
- Routes: `src/pages/privacy/ahatrove.astro` (English) and `src/pages/[lang]/privacy/ahatrove.astro` (nine localized routes).
- Language switcher on every page (10 language links, current page marked), canonical + hreflang alternates (`en, vi, ko, ja, zh-Hans, de, pt, es, it, fr, x-default`), localized structured data (WebPage + BreadcrumbList + SoftwareApplication), print styles, responsive layout.
- Discovery: `src/pages/sitemap.xml.ts` (10 URLs with alternates), `src/components/shell/Footer.astro` (“AhaTrove privacy”), `src/pages/privacy.astro` (links to all 10 language versions).
- CSS fixes in `src/styles/global.css` for narrow phones: long words/URLs/h1 wrap inside `.ahatrove-policy-page`.
- Tests: `tests/unit/ahatrove-privacy.test.ts` (5 tests), `tests/e2e/ahatrove-privacy.spec.ts` (23 tests), `tests/e2e/a11y.spec.ts` routes extended with `/privacy/ahatrove` and `/vi/privacy/ahatrove`.

## 2. Verification executed locally

| Check | Command | Result |
|---|---|---|
| TypeScript/Astro diagnostics | `npm run typecheck` | Passed — 0 errors, 0 warnings, 2 pre-existing hints |
| Unit tests (full suite) | `npx vitest run` | **44 files / 319 tests passed**, including 5 new AhaTrove policy tests |
| Production build | `npm run build` | Passed — 137 pages built; all 10 AhaTrove policy HTML files generated |
| SEO lint | `npm run seo:lint` | Passed — 140 pages, canonical host `www.tinkerfern.work` |
| Link check | `npm run check:links` | Passed — 140 HTML files, no broken internal links, minimum inbound links satisfied |
| Sitemap check | `npm run check:sitemap` | Passed — 134 indexable URLs, lastmod/canonical match |
| Policy E2E (Chromium) | `npx playwright test tests/e2e/ahatrove-privacy.spec.ts --retries=0` | **23/23 passed** — all 10 locales: title/description/canonical/hreflang/schema/15 headings/TOC; language switcher; footer/privacy/sitemap discovery; responsive 320–1366 px with zero horizontal overflow |
| Accessibility (axe) | `npx playwright test tests/e2e/a11y.spec.ts -g "privacy/ahatrove" --retries=0` | **2/2 passed** — no serious/critical WCAG 2.2 AA violations on EN and VI |
| Lint / format | `npx eslint src tests...`; `npx prettier --check ...` | Passed |

## 3. Live verification after Vercel deployment

Fetched from production over HTTPS after pushing `9cec957`:

| URL | HTTP | Title | Canonical | 2.3.0 content |
|---|---|---|---|---|
| `/privacy/ahatrove` | 200 | AhaTrove Privacy Policy \| TinkerFern | matches URL | yes |
| `/vi/privacy/ahatrove` | 200 | Chính sách quyền riêng tư của AhaTrove \| TinkerFern | matches URL | yes |
| `/ko/privacy/ahatrove` | 200 | AhaTrove 개인정보 처리방침 \| TinkerFern | matches URL | yes |
| `/ja/privacy/ahatrove` | 200 | AhaTrove プライバシーポリシー \| TinkerFern | matches URL | yes |
| `/zh/privacy/ahatrove` | 200 | AhaTrove 隐私政策 \| TinkerFern | matches URL | yes |
| `/de/privacy/ahatrove` | 200 | Datenschutzerklärung für AhaTrove \| TinkerFern | matches URL | yes |
| `/pt/privacy/ahatrove` | 200 | Política de Privacidade do AhaTrove \| TinkerFern | matches URL | yes |
| `/es/privacy/ahatrove` | 200 | Política de Privacidad de AhaTrove \| TinkerFern | matches URL | yes |
| `/it/privacy/ahatrove` | 200 | Informativa sulla privacy di AhaTrove \| TinkerFern | matches URL | yes |
| `/fr/privacy/ahatrove` | 200 | Politique de confidentialité d'AhaTrove \| TinkerFern | matches URL | yes |

The AhaTrove app uses these URLs in its in-app Privacy Policy WebView (`privacyPolicyUrlForLocale` in `lib/core/l10n/privacy_policy.dart` in the `mystery_box` repository), mapped by app locale; pt-BR/pt-PT use `/pt/...` and es-ES/es-MX use `/es/...`.

## 4. Scope and notes

- Only policy-related files (`ahatrove-privacy*`, `AhatrovePolicyLayout.astro`, routes, sitemap/footer/website privacy links, CSS wrap fix, tests) and this report were committed. Pre-existing modified QA screenshots, `docs/qa/vitals.json` and `QA_TEST_REPORT.md` were left untouched/uncommitted.
- The policy page loads the site-wide TinkerFern footer/header and privacy instrumentation as any other page; the in-app WebView disables JavaScript so page content renders without running site scripts.
- Legal review of the policy wording and Google Play Data safety / content rating declarations remain the publisher's responsibility before submission.
