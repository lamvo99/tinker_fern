# Image Resizer

## Metadata
- **ID:** `image-resizer`
- **Category:** Image
- **Input:** image plus dimensions/mode
- **Output:** resized image
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Dropzone; preview; width/height fields; aspect lock; presets; fit mode contain/cover; export format/quality where supported.
- Show original dimensions and output dimensions; download button.

## Logic and implementation notes
- Validate dimensions positive integer; max edge 8192px and max pixel area 40MP default, adjust after device tests.
- Aspect lock computes dependent dimension using source ratio; avoid cumulative rounding drift.
- Fit/crop behavior explicitly previewed; no unexpected crop.
- canvas drawImage; export Blob; verify output MIME.
- Warn about memory for very large images; release bitmap/canvas on reset.

## Acceptance test cases
1. aspect ratio preserved when locked within rounding tolerance.
2. custom dimensions accepted/rejected correctly.
3. max edge/pixel limits enforced.
4. contain/cover visual result verified.
5. alpha preserved for PNG/WebP; JPEG background explicit.
6. export extension/MIME consistent.
7. keyboard changes dimensions and preview announced.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
