---
title: 'UUID v4 vs v7: which one should you use?'
seoTitle: 'UUID v4 vs v7: Which to Use'
description: 'Version 4 is random; version 7 is time-ordered. Compare privacy, database indexing, sorting and collision risk before choosing a UUID.'
category: data
relatedTools: ['uuid-generator', 'hash-generator', 'json-formatter']
reviewed: '2026-12-07'
order: 14
---

UUIDs are 128-bit identifiers written in a canonical `8-4-4-4-12` hex format. Two versions dominate new applications: version 4, which is random, and version 7, which starts with a timestamp. The choice affects database performance, sort order and how much information the identifier reveals.

## Version 4: random

A v4 UUID uses 122 random bits. The remaining bits identify the version (`4`) and the RFC variant (`10xx`). Two values generated on different machines have no relationship, and the identifier does not reveal when it was created.

That is good for privacy and for distributed generation: no coordination is needed. It is awkward for B-tree indexes because inserts arrive in random order, causing page splits and write amplification at scale. Many databases handle this fine at moderate volume; very high insert rates often benefit from a time-ordered key.

## Version 7: time-ordered

A v7 UUID begins with a 48-bit Unix timestamp in milliseconds, followed by random bits:

```text
0192f3a4-5b6c-7d8e-9f01-23456789abcd
^^^^^^^ timestamp       ^ random
```

Because the timestamp is the most significant part, v7 values sort close to creation order as text or bytes. New rows tend to append to the end of an index instead of scattering across it. The random tail keeps values unique within the same millisecond.

Version 7 does reveal an approximate creation time. If the identifier is exposed publicly, that may be a privacy consideration. It is usually a minor one, but it is still information that v4 does not leak.

## What v7 does not guarantee

- **Strict monotonicity.** Two values generated in the same millisecond are ordered only by their random tail. A process can produce a later value that sorts before an earlier one within that millisecond.
- **No gaps.** Timestamps are not a sequence. Concurrent generators can produce values that are not strictly increasing.
- **Sortable across clock changes.** If the system clock moves backwards, newly generated v7 values may sort before older ones. Do not use v7 as a replacement for a real sequence when strict ordering matters.

For most application keys, “approximately time-ordered” is enough. If you need strict order, use a database sequence or a dedicated Snowflake-style generator.

## Collision risk

A v4 UUID has 122 random bits. A v7 UUID has 74 random bits after the timestamp and version fields. Both are far beyond the point where accidental collisions are a practical concern for normal application volumes. The birthday bound for 74 bits is still enormous, but v7 assumes the timestamp is part of the uniqueness budget.

## Which should you choose?

| Requirement                                   | Better choice                |
| --------------------------------------------- | ---------------------------- |
| No creation-time disclosure                   | v4                           |
| Database index locality at high insert volume | v7                           |
| Simple distributed generation                 | v4                           |
| Human-sortable IDs                            | v7                           |
| Strict sequential order                       | Neither; use a sequence      |
| Compatibility with old systems                | v4 is more widely recognised |

A common pattern is to use v7 for internal primary keys and v4 for public-facing identifiers or correlation IDs. That keeps index inserts local while limiting timestamp disclosure on URLs.

## Generating and validating

The [UUID generator](/tools/uuid-generator) creates v4 and v7 values locally. It sets the version and variant bits correctly and lets you copy or download up to 100 at once. The browser's `crypto.randomUUID()` produces v4; v7 is assembled from the current millisecond plus `crypto.getRandomValues`.

Do not validate a UUID with a loose regex that accepts any hex shape. Check the version nibble, the variant bits and the canonical grouping. If you are storing IDs in a database, use the native UUID type when available rather than a variable-length string.

Further reading: RFC 9562 defines UUID versions 4 and 7, including the bit layout and timestamp semantics.
