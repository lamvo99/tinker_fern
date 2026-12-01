# Coding standards and source rules

## TypeScript
- `strict: true`; avoid `any`; use `unknown` plus runtime validation for external/untrusted values.
- No non-null assertion unless justified in comment and covered by test.
- Prefer pure functions for transformations; separate UI, validation, processing and download.
- All tool processors expose deterministic typed functions that can be unit tested without DOM.
- No business logic in Astro templates.

## Naming
- Components: PascalCase; functions/variables: camelCase; constants: UPPER_SNAKE_CASE only for fixed global constants.
- Tool folder and route slug: kebab-case.
- Tests: `*.test.ts`; E2E: `*.spec.ts`.
- Use exact registry IDs; never derive routes from display text at runtime.

## Error handling
- User-facing errors are short and actionable; internal error details remain generic.
- Catch errors at tool boundary, classify validation/unsupported/processing/export.
- Never swallow errors silently; never expose stack traces in UI.
- Do not log input values, filenames, file metadata or generated outputs.

## File handling
- Check MIME and magic/signature where feasible; do not trust extension alone.
- Enforce file count and byte limits before decoding.
- Use object URLs only for preview/download and revoke when no longer needed.
- Clear references and canvas/worker memory on reset/unmount.
- No base64 conversion of large files unless required; use Blob/ArrayBuffer.

## Dependencies
- Keep dependencies minimal and browser-compatible.
- Use package lock; no floating version ranges for release-critical packages.
- Review license, maintenance, known vulnerabilities, bundle size and browser support.
- Do not add packages with telemetry or runtime API requirements without review.
- Use lazy imports for heavy PDF/ZIP/image libraries.

## Code review checklist
- Does this feature need a dependency? Can Web APIs do it?
- Does it introduce backend/network behavior?
- Does it work with keyboard and screen reader?
- Are empty, error, loading and success states defined?
- Are unit and E2E tests present?
- Does it add duplicate/near-duplicate SEO content?
- Are privacy docs and tool registry metadata updated?
