# Scope, assumptions and architecture decisions

## Approved baseline
- Static-first site with Astro (recommended) and TypeScript.
- Static output only; no SSR adapter, server actions, API routes or serverless functions.
- Client-side tools, local browser storage and service worker cache.
- English-first content and SEO.
- App promotion contextually, not through intrusive popups.

## Architecture Decision Records
### ADR-001 — Astro static output
**Decision:** Astro with `output: 'static'`.  
**Reason:** mostly content and static tool pages; ship minimal JS and hydrate only interactive tool islands. Astro documents static output as default target.  
**Alternatives:** Next.js static export (acceptable if project constraints favor it); plain Vite SPA is not preferred because SEO pages should render HTML at build time.

### ADR-002 — No backend
**Decision:** no custom backend in v1.  
**Consequence:** no cloud save, accounts, live data APIs or hosted result links. Use browser-local capabilities and downloadable output.

### ADR-003 — Local state only
**Decision:** localStorage for small preferences/favorites/recent; IndexedDB only if future tool needs substantial structured local persistence. Never store uploaded file contents in localStorage.

### ADR-004 — Analytics optional
**Decision:** site must function without analytics. If added, privacy policy and consent requirements are reviewed for target jurisdictions; events exclude text, filenames, image bytes, generated passwords and user content.

### ADR-005 — Static app catalog
**Decision:** app metadata in local typed content files; official outbound links must be manually verified at release.

## Explicitly forbidden without a new ADR
- Any backend/API/database, authentication, user file upload, cloud processing, secrets in client bundle.
- Dependencies that require network at runtime for core tool functionality.
- Remote fonts or remote images required for above-the-fold layout.
- User data in URL query string, logs, analytics or error telemetry.
- Claiming every tool is offline until its dependency/assets are confirmed cached.
