import { parseAllDocuments, stringify } from 'yaml';

export type JsonYamlMode = 'json-to-yaml' | 'yaml-to-json';

export type ConvertResult =
  | {
      ok: true;
      output: string;
    }
  | {
      ok: false;
      error: string;
    };

export function jsonToYaml(text: string, indent = 2): ConvertResult {
  try {
    const value: unknown = JSON.parse(text);
    return {
      ok: true,
      output: stringify(value, { indent, lineWidth: 0, minContentWidth: 0 }),
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Invalid JSON.' };
  }
}

export function yamlToJson(text: string, indent = 2): ConvertResult {
  try {
    const documents = parseAllDocuments(text, { prettyErrors: true });
    const errors = documents.flatMap((document) => document.errors);
    if (errors.length > 0) return { ok: false, error: errors[0]?.message ?? 'Invalid YAML.' };
    if (documents.length !== 1) {
      return { ok: false, error: 'Use exactly one YAML document. Multi-document streams are not supported.' };
    }
    const value = documents[0]?.toJS();
    return { ok: true, output: JSON.stringify(value, null, indent) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Invalid YAML.' };
  }
}
