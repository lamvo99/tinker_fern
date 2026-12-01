# Test strategy and quality gates

## Test pyramid
1. **Unit (Vitest):** pure transforms, validators, math, encoders, conversion tables, utility functions.
2. **Component/integration:** tool UI states, input/output, clipboard/download adapters, storage fallback.
3. **E2E (Playwright):** routes, primary tool workflows, navigation, responsive behavior, PWA/offline.
4. **Accessibility:** axe automated + manual keyboard/screen reader checks.
5. **Privacy/network:** intercept requests and assert no user content/file bytes leave origin.
6. **Performance:** bundle budgets, Lighthouse CI, operation responsiveness, large input.
7. **Manual release validation:** target Windows desktop browsers and Android Chrome.

## Required commands (package scripts)
- `pnpm install --frozen-lockfile`
- `pnpm lint`
- `pnpm format:check`
- `pnpm typecheck`
- `pnpm test:unit -- --run`
- `pnpm test:e2e`
- `pnpm test:a11y`
- `pnpm build`
- `pnpm preview` (then smoke test)
- `pnpm audit` or selected dependency scanner

OpenCode must create and document exact scripts; no script may report success while skipping tests.

## Global test matrix
- Chromium/Edge latest stable on Windows.
- Firefox latest stable for core text/calculator tools.
- WebKit/Safari where CI capability permits; document gaps.
- Android Chrome current on a real device or reliable emulator.
- viewport 320x640, 390x844, 768x1024, 1366x768, 1920x1080.
- keyboard-only, reduced motion, zoom 200%, high contrast where available.

## Every tool must test
- Happy path.
- Empty input.
- Invalid input.
- Boundary values and maximum size.
- Unicode / Vietnamese / emoji as relevant.
- Reset and repeated operation.
- Copy/download correctness.
- Error recovery.
- Keyboard and screen-reader labels.
- No data in network, console, URL, local storage or analytics unless explicitly approved.
- No severe main-thread blocking / memory leak.

## CI blocking criteria
- Lint, typecheck, unit, E2E, accessibility smoke or production build fails.
- Any critical/high dependency vulnerability without documented mitigation.
- Unexpected network request or user data exfiltration.
- Broken canonical/robots/sitemap or major console error on key route.
- Lighthouse/size budget regression beyond agreed threshold without approved exception.
