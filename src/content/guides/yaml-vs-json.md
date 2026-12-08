---
title: 'YAML vs JSON: choosing a configuration format'
seoTitle: 'YAML vs JSON for Config Files'
description: 'YAML is easier to read; JSON is stricter and universal. Compare comments, anchors, types, indentation pitfalls and safe conversion.'
category: data
relatedTools: ['json-yaml', 'json-formatter', 'csv-to-json']
reviewed: '2026-12-07'
order: 16
---

YAML and JSON describe the same kind of data: objects, lists, strings, numbers and booleans. They make different trade-offs. JSON is strict, universal and unambiguous. YAML is easier for people to read and write, especially for configuration, but indentation and extra features create their own failure modes.

## The data model is similar

A JSON object maps naturally to a YAML mapping:

```yaml
name: TinkerFern
tools: 33
local: true
tags:
  - json
  - yaml
```

The equivalent JSON is familiar:

```json
{
  "name": "TinkerFern",
  "tools": 33,
  "local": true,
  "tags": ["json", "yaml"]
}
```

Both support nested objects and arrays. JSON has one number type; YAML parsers may map integers and floats differently. JSON has no comments; YAML does. YAML allows a document to begin with `---` and multiple documents in one stream; JSON does not.

## Where YAML is nicer

- **Comments.** A line beginning with `#` is ignored, which is useful for explaining configuration values.
- **Less punctuation.** Quotes, commas and braces are often optional.
- **Multi-line strings.** Block scalars such as `|` and `>` keep prose readable.
- **Anchors and aliases.** A reusable block can be referenced instead of duplicated.
- **Human editing.** A small config file is easier to scan.

Anchor example:

```yaml
defaults: &defaults
  retries: 3
  timeout: 30

production:
  <<: *defaults
  timeout: 60
```

That merge is a YAML feature, not a JSON one. A converter will expand the merged values into ordinary JSON.

## Where JSON is safer

- **One grammar.** Every parser agrees on the syntax.
- **No indentation ambiguity.** Nesting is explicit, so copy/paste cannot silently change meaning.
- **Universal support.** APIs, package manifests and browser tooling all speak JSON.
- **No executable tags.** YAML's optional tags can construct typed objects; use a safe parser and never load untrusted YAML with unrestricted constructors.

Indentation is the classic YAML trap. A tab is not a valid indentation character in YAML. Two spaces and four spaces are both common, but the same file should use one consistently. A list item aligned one column too far can become a child mapping instead of a sibling.

## Duplicate keys and type surprises

YAML permits duplicate keys in some parsers; the last value may win or the parser may reject it. JSON parsers usually keep the last duplicate too. If the value matters, validate with a linter that rejects duplicates.

YAML can also surprise with implicit types. `yes`, `no`, `on` and `off` were booleans in older YAML 1.1 parsers; YAML 1.2 treats them as strings. The string `1.0` may become a number. Quote values that must stay strings, such as version numbers and postal codes.

## Converting between the formats

A good converter should:

1. Parse the source strictly and report the first error with a location.
2. Preserve key order and data types.
3. Reject multi-document YAML instead of silently keeping the first document.
4. Drop comments when converting to JSON, because JSON has no comments.
5. Expand anchors and aliases rather than emitting them into JSON.

The [JSON ↔ YAML converter](/tools/json-yaml) validates both sides locally, supports two- or four-space indentation and lets you swap the result back into the input. Use the [JSON formatter](/tools/json-formatter) to inspect the JSON output with a tree view, or the [CSV to JSON converter](/tools/csv-to-json) when the source is a spreadsheet rather than a config file.

## A practical default

Use JSON for APIs, machine-to-machine payloads and package metadata. Use YAML for human-maintained configuration where comments and block strings matter. Avoid YAML for untrusted input unless the parser is configured with a safe schema. Avoid JSON when a human has to maintain a large file by hand; comments cannot be added, and a single missing comma breaks the whole document.

Further reading: RFC 8259 for JSON and the YAML 1.2 specification.
