# Image Format Converter

## Metadata
- **ID:** `image-converter`
- **Category:** Image
- **Input:** image and output format
- **Output:** converted image
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Dropzone, input preview, output format JPG/PNG/WebP (AVIF only if supported), quality/background controls when applicable.
- Display output preview, actual MIME and size; download.

## Logic and implementation notes
- Check browser encoder support by attempting toBlob and validating blob.type; don't rely only on `canvas.toDataURL` string.
- Animated formats excluded and clearly stated; first-frame conversion must not be implied as full animation.
- SVG input excluded in MVP to avoid active content risk.
- Transparency to JPEG requires selected background.
- File names sanitized; output extension based on actual MIME.

## Acceptance test cases
1. each supported input/output pair tested across Chrome/Edge/Firefox/Safari target.
2. unsupported encoder produces fallback/message, not mislabeled file.
3. transparency policy enforced.
4. animated GIF rejected or explicitly first-frame mode if later added.
5. corrupted file rejected.
6. network audit shows no upload.
7. export can be opened by native viewer.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
