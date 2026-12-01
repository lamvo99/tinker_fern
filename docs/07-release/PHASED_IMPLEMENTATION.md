# OpenCode phased implementation plan

## Execution protocol
- OpenCode must first inspect repository and report actual baseline, then reconcile docs with existing files. Do not overwrite user work blindly.
- Work one phase at a time. At each phase: implement -> run tests -> inspect output -> fix -> update `docs/implementation/STATUS.md` and phase report.
- Do not mark complete based on code presence; provide commands and actual test counts/results.
- If blocked by missing brand/domain/app metadata, use config placeholders and flag release blocker.

## Phase 0 — Repository baseline
Inspect environment, package manager, Node version, existing app/docs. Create baseline report and proposed exact commands. Confirm static-only architecture.
**Gate:** no backend requirement discovered; stack/build plan approved.

## Phase 1 — Foundation
Set up Astro static output, TypeScript strict, lint/format, tests, CI, tokens, base layout, header/footer, responsive nav, 404, privacy/terms placeholders.
**Gate:** static build; all base routes render; no runtime server adapter.

## Phase 2 — Content and route system
Typed tool registry, category/app/guide content schema, static route generation, SEO metadata, canonical, sitemap, robots, breadcrumbs, search index.
**Gate:** build validation catches duplicate/missing registry metadata; static HTML route test passes.

## Phase 3 — Shared tool framework
Tool shell, input/output controls, file dropzone, copy/download, status/error, storage, worker abstraction, object URL lifecycle, privacy network test harness.
**Gate:** fixture tool passes shared E2E and accessibility tests.

## Phase 4 — P0 text/developer tools
Implement JSON, Text Toolkit, Diff, Base64, Password, UUID. Add specs/tests and run cross-browser checks.
**Gate:** all related unit/E2E tests pass; password uses Web Crypto; no data leak.

## Phase 5 — P0 generator/design/calculator tools
QR, palette, color converter, percentage/date/unit calculators.
**Gate:** conversion/math test fixtures and QR scan tests pass; precision rules documented.

## Phase 6 — Image tools
Compressor, resizer, converter; file limits, previews, memory cleanup, format support checks, worker where needed.
**Gate:** browser matrix, near-limit file tests, network privacy audit, no MIME/extension mismatch.

## Phase 7 — Growth pages and app funnel
Tools index/category, guides, apps index/detail, related-tool links, contextual Pixora/Namerly CTAs. Verify all product claims and outbound links.
**Gate:** no placeholder app claims; content uniqueness review; app CTA events don't include user data.

## Phase 8 — PWA, SEO, accessibility, performance hardening
Manifest, service worker, offline tests, Search Console readiness, Lighthouse CI, axe/manual accessibility, mobile QA, security headers.
**Gate:** release checklist pass; no high/critical findings.

## Phase 9 — Production release
Set legal/contact values; verify DNS/HTTPS for `tinkerfern.work`; deploy static `dist`; smoke test production; submit sitemap; verify analytics/privacy; publish release notes.
**Gate:** human owner approves final launch; OpenCode must not fabricate approval.

## Required artifacts from OpenCode
- `docs/implementation/BASELINE_REPORT.md`
- `docs/implementation/STATUS.md`
- `docs/implementation/PHASE_XX_REPORT.md` for each phase
- `docs/implementation/TEST_RESULTS.md`
- `docs/implementation/KNOWN_ISSUES.md`
- screenshots of key screens at desktop/mobile
- final build/test commands and actual results
