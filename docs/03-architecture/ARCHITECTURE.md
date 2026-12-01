# Architecture — static, no backend

## Recommended stack
- Astro (current stable compatible version at implementation time), `output: 'static'`.
- TypeScript strict mode.
- Astro components for shell/content; framework islands only if a specific tool requires React/Svelte. Prefer vanilla TypeScript components to reduce runtime.
- CSS Modules or scoped CSS + global design tokens; no large UI kit unless justified.
- Vitest for unit/integration; Playwright for browser E2E; axe-core Playwright integration for automated accessibility checks.
- ESLint + Prettier + TypeScript; package manager pnpm.

## Runtime architecture
1. Build-time content: tool registry, category metadata, app catalog, guide markdown.
2. Static route generation: homepage, tool pages, category pages, guides, app pages.
3. Tool island: imports only the code for current tool; dynamic import per tool to keep page JS lean.
4. Processing: Web APIs or pure TypeScript libraries; Web Worker for heavy tasks.
5. Export: Blob + object URL; revoke URLs when no longer needed.
6. Local preference storage: versioned localStorage; safe fallback if unavailable.
7. Service worker: cache shell/static assets and explicitly approved tool assets; never cache user Blob/file data.

## Suggested project structure
```
public/
  icons/ manifest.webmanifest robots.txt
src/
  components/
    shell/ Header.astro Footer.astro MobileNav.astro
    ui/ Button.astro Input.astro ToolCard.astro Breadcrumbs.astro Status.astro
    tool/ ToolShell.astro Dropzone.astro DownloadButton.astro
  content/
    tools/ (typed registry or content files)
    categories/
    apps/
    guides/
  layouts/ BaseLayout.astro ToolLayout.astro ArticleLayout.astro
  pages/
    index.astro tools/index.astro tools/[slug].astro
    category/[slug].astro guides/index.astro guides/[slug].astro
    apps/index.astro apps/[slug].astro about.astro privacy.astro terms.astro contact.astro
  tools/
    registry.ts types.ts shared/
    json/ text/ diff/ base64/ qr/ password/ uuid/ color/ calculator/ image/
  lib/
    storage/ search/ file/ download/ validation/ analytics/
  styles/ tokens.css global.css
  workers/
 tests/
   unit/ integration/ e2e/ fixtures/
```

## Tool registry contract
Each tool entry includes:
- `id`, `slug`, `name`, `shortDescription`, `category`, `keywords`
- `icon`, `route`, `featured`, `relatedToolIds`
- `localProcessing: true`, `offlineSupport: 'verified' | 'partial' | 'not-guaranteed'`
- `inputTypes`, `outputTypes`, `maxInputBytes` where applicable
- `componentLoader` (lazy import)
- `seo`: title, description, canonical, uniqueIntro, FAQ only if valid
- `status: 'published' | 'draft'`

Build must fail for duplicate slug/id, missing metadata, missing tests, invalid related IDs, unapproved runtime network dependency, or published tool without content.

## Tool lifecycle
`idle -> validating -> processing -> success | error`; cancel/reset transitions return to idle. Tool state must be isolated; never share input payload between tool modules.

## Worker contract
- Typed messages: `{ requestId, type, payload }` and `{ requestId, type: 'progress'|'result'|'error', payload }`.
- Validate payload before dispatch.
- Handle worker crash/unsupported worker with graceful main-thread fallback only for small inputs.
- Terminate worker on tool teardown/cancel.
- No console.log of user content.

## Build and hosting
- `pnpm build` emits static `dist/`.
- Host serves files over HTTPS with correct MIME types, fallback only where compatible with static routes.
- Configure redirects, headers, CSP, cache policy and 404 behavior at static host/CDN level.
- No runtime secrets or private env vars. `PUBLIC_` variables are considered visible to users.
