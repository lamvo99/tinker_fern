# Image Compressor

## Metadata
- **ID:** `image-compressor`
- **Category:** Image
- **Input:** JPG/PNG/WebP image file
- **Output:** compressed image file
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Dropzone with explicit formats and 20 MiB limit; file picker always available.
- Preview original and output; quality slider for lossy formats; format selector only for supported encoders.
- Show before/after bytes and percentage; download with safe filename.
- Do not promise smaller output; if output larger, tell user and allow download/original.

## Logic and implementation notes
- Decode with createImageBitmap or Image; use canvas/OffscreenCanvas where supported.
- Encode using canvas.toBlob; verify returned MIME because browser may fall back.
- JPEG quality 0.1–1; PNG may not offer lossy quality; do not imply quality slider affects PNG if browser doesn't.
- Preserve orientation as browser-decoded; disclose metadata stripped by canvas.
- Reject SVG/animated GIF in MVP; no transparency loss silently when converting to JPEG (offer background color or block).
- Worker/OffscreenCanvas optional; avoid main-thread long tasks.
- Revoke preview/download object URLs after lifecycle ends.

## Acceptance test cases
1. valid JPEG/PNG/WebP decode and export.
2. corrupt file and renamed non-image rejected.
3. file >20 MiB rejected before decode.
4. transparent PNG->JPEG requires background handling.
5. output MIME/extension match actual Blob.
6. output size compare; larger result warning.
7. no file bytes/name in network requests.
8. object URLs revoked on reset/unmount; repeated use no memory growth.
9. 4GB RAM/low-end test no tab crash for accepted limit.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
