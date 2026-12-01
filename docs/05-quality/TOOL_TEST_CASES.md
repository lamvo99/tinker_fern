# Cross-tool test case templates

Use these templates for each tool; combine with tool-specific spec cases.

## TC-GLOBAL-001: First load
- Given a cold browser cache, visit tool route.
- Expect static content and tool name render; no hydration/runtime fatal error; primary control visible.

## TC-GLOBAL-002: Keyboard-only
- Tab from address bar through page.
- Expect all controls reachable, visible focus, Enter/Space works, Escape closes overlays, focus returns.

## TC-GLOBAL-003: Invalid input recovery
- Submit invalid data.
- Expect inline error, no crash, original input preserved, focus/error association clear.
- Correct input and submit; expect success without reload.

## TC-GLOBAL-004: Reset
- Enter data and produce output; reset.
- Expect input/output/preview cleared, workers terminated, object URLs released, no residual sensitive state.

## TC-GLOBAL-005: Privacy
- Intercept fetch/XHR/beacon/WebSocket and inspect requests while tool used.
- Expect no user input, file bytes, filename or output transmitted. Only allow static asset requests and documented consented analytics with allowlisted non-content properties.

## TC-GLOBAL-006: Storage unavailable
- Block localStorage or throw quota/security error.
- Expect tool remains functional; favorites/recent gracefully disabled with unobtrusive message.

## TC-GLOBAL-007: Mobile viewport
- At 320x640 and 390x844.
- Expect no page-level horizontal scroll; controls fit; preview scales; tap targets accessible.

## TC-GLOBAL-008: Offline after warm cache
- Warm tool assets, go offline, reload and perform task.
- Expect tool works only if registry says offline verified; otherwise clear offline explanation.

## TC-GLOBAL-009: Repeated processing / memory
- Process/reset/repeat 10 times with near-limit input.
- Expect no unbounded object URL/worker/canvas growth, no crash.

## TC-GLOBAL-010: SEO static content
- Fetch built HTML without executing JS.
- Expect title, H1, description, intro, canonical and crawlable links present.
