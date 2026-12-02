# Audit execution log — tinkerfern.work

Started: 2026-12-02
Source backlog: `docs/AUDIT-TASKS.md`

Each entry records what was verified, what changed, commands run and the actual result. Baseline findings that differ from the audit are corrected here rather than assumed.

## Baseline (before changes)

| Check | Actual result |
| --- | --- |
| Framework | Astro 5.16.5, static output |
| Build | 39 HTML pages |
| Unit tests | 16 files, 138 assertions — PASS |
| E2E suite | 136 Chromium tests — PASS (last run before this audit) |
| Guides | **6**, not 3 (audit was based on the live site's older state) |
| robots.txt | Exists and returns 200; references `/sitemap-index.xml` |
| sitemap.xml | 404 live; sitemap-index works |
| /search robots | `noindex, follow` already present |
| 404 | Real HTTP 404 already |
| Host conflict | Confirmed: apex 308 → www, while canonical/OG say apex |
| Metadata | 32 seo-lint failures initially (titles/descriptions, one canonical edge case) |
| OG images | One shared `og-default.png` |
| Analytics | None configured |
| Ads | None configured |
| App listings | 0 verified |
| App CTA | None |

## T0.1 — Repo survey and site map

- Status: PASS
- Files: `docs/SITE-MAP.md`, `docs/AUDIT-TASKS.md`, `docs/OWNER-TODO.md`
- Verification: build produces 39 HTML pages; route table matches the built output.
- Notes: live site is on Vercel; apex→www redirect conflicts with canonical apex. Recorded for T1.1 and owner.

## T0.2 — Test suite and baseline

- Status: IN PROGRESS
- Work: SEO lint, link checker, sitemap checker, cross-browser Playwright projects, Lighthouse baseline.
- Files: `scripts/seo-lint.mjs`, `scripts/lib/site.mjs`, `scripts/check-links.mjs`, `scripts/check-sitemap.mjs`, Playwright config.

## T0.3 — Shared registry

- Status: PENDING REVIEW (tools already use a registry; gaps: guide draft status, reviewedAt, relatedApps, app schema fixtures)
