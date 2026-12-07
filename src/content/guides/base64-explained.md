---
title: 'Base64 explained with examples'
seoTitle: 'Base64 Explained with Examples'
description: 'Base64 turns bytes into text for data URLs, email and tokens. Learn the 33% overhead, URL-safe variants, padding and common mistakes.'
category: data
relatedTools: ['base64', 'image-to-base64', 'jwt-decoder']
reviewed: '2026-12-07'
order: 13
---

Base64 is an encoding, not an encryption method. It turns arbitrary bytes into a restricted alphabet of ASCII characters so the data can travel through systems that expect text. Anyone can decode it, so it must never be used to protect a password, an API key or personal data.

## How the encoding works

Base64 takes three bytes (24 bits) at a time and splits them into four groups of six bits. Each six-bit value maps to one of 64 characters:

```text
A-Z a-z 0-9 + /
```

If the final group has only one or two bytes, padding with `=` fills the output to a multiple of four characters. That is why `Hello` becomes `SGVsbG8=` and a single byte can produce a value ending in `==`.

The important consequence is size: three bytes become four characters, so Base64 output is about **33% larger** than the binary input. For a 300 KB image, expect roughly 400 KB of text before any compression.

## Where Base64 is used

- **Data URLs.** `data:image/png;base64,...` embeds a file directly in HTML or CSS. Useful for small icons; wasteful for large photos.
- **Email attachments.** MIME encodes attachments as Base64 because email transport is text-oriented.
- **JSON and configuration.** Binary blobs such as keys or small images can be stored in a text field.
- **Tokens.** JWT header and payload segments are Base64URL-encoded JSON, though the signature is what provides integrity.
- **Basic authentication.** The `Authorization: Basic` header encodes `user:password`, which is only safe over HTTPS and is not a substitute for a proper auth scheme.

## URL-safe Base64

Standard Base64 uses `+` and `/`, which have meaning inside a URL. Base64URL replaces them with `-` and `_` and often omits padding. JWT uses Base64URL for exactly this reason.

The two variants are not interchangeable. Decoding a Base64URL string with a standard decoder may fail or produce the wrong bytes. Use the variant named by the format you are working with.

## Common mistakes

- **Treating it as encryption.** Base64 hides nothing. Use AES-GCM or another authenticated cipher when confidentiality is required.
- **Embedding large images.** A data URL cannot be cached separately, increases HTML size and may block rendering. Keep large images as files.
- **Forgetting the MIME type.** A bare Base64 string has no type. A data URL needs `data:image/png;base64,` before the payload.
- **Assuming text is UTF-8.** Base64 decodes to bytes. If those bytes are not valid UTF-8, decoding as text will corrupt or reject them. The [Base64 tool](/tools/base64) reports invalid UTF-8 instead of silently replacing characters.
- **Ignoring whitespace and line breaks.** Many decoders tolerate them; strict ones do not. Strip whitespace before comparing or signing.
- **Comparing encoded strings.** Two different Base64 strings can decode to the same bytes if padding or line wrapping differs. Compare decoded bytes when identity matters.

## Checking an example

Encode the three bytes for `Man`:

```text
M   a   n
4D  61  6E
010011 010110 000101 101110
T      W      F      u
```

The result is `TWFu`, with no padding because the input length is a multiple of three. Add another byte and the output grows to four characters plus padding rules.

To inspect a value, paste it into the [Base64 encoder/decoder](/tools/base64). The tool runs locally, shows the decoded text and rejects malformed padding. For an image, the [image to Base64 converter](/tools/image-to-base64) produces a ready data URL, CSS background or HTML snippet.

## Base64 and JWTs

A JWT looks like three Base64URL segments separated by dots. Decoding the first two is trivial; it reveals the algorithm and claims. The third segment is a signature over the first two, and verifying it requires the key. Decoding without verification is useful for debugging but never proves authenticity. The [JWT decoder](/tools/jwt-decoder) shows both the decoded claims and the verification status.

Further reading: RFC 4648 defines Base64 and Base64URL, and RFC 7515 defines the JWT compact serialization.
