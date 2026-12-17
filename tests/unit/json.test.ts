import { describe, expect, it } from 'vitest';
import {
  JSON_LIMITS,
  byteLength,
  diffJsonValues,
  formatJson,
  jsonToTypeScript,
  locateError,
  minifyJson,
  sizeWarning,
  suggestJsonFix,
  validateJson,
} from '../../src/tools/json/logic';

describe('json formatter', () => {
  it('formats every JSON value type', () => {
    const values = ['{"a":1}', '[1,2,3]', '"text"', '42', 'true', 'null'];
    for (const value of values) {
      const result = formatJson(value);
      expect(result.ok).toBe(true);
    }
    const object = formatJson('{"a":1,"b":[true,null]}');
    expect(object.ok && object.output).toBe('{\n  "a": 1,\n  "b": [\n    true,\n    null\n  ]\n}');
  });

  it('honours indentation options', () => {
    const two = formatJson('{"a":1}', '2');
    const four = formatJson('{"a":1}', '4');
    const tab = formatJson('{"a":1}', 'tab');
    expect(two.ok && two.output).toContain('  "a"');
    expect(four.ok && four.output).toContain('    "a"');
    expect(tab.ok && tab.output).toContain('\t"a"');
  });

  it('minifies and keeps semantic equivalence', () => {
    const input = '{\n  "a": [1, 2],\n  "b": "x"\n}';
    const formatted = formatJson(input);
    const minified = minifyJson(input);
    expect(formatted.ok).toBe(true);
    expect(minified.ok).toBe(true);
    if (formatted.ok && minified.ok) {
      expect(JSON.parse(formatted.output)).toEqual(JSON.parse(minified.output));
      expect(minified.output).toBe('{"a":[1,2],"b":"x"}');
    }
  });

  it('reports invalid trailing commas with a location', () => {
    const result = formatJson('{\n  "a": 1,\n}');
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.line).toBeGreaterThan(0);
      expect(result.error.column).toBeGreaterThan(0);
      expect(result.error.message.length).toBeGreaterThan(0);
    }
  });

  it('rejects comments, single quotes and unquoted keys', () => {
    expect(validateJson('{// nope\n"a":1}').ok).toBe(false);
    expect(validateJson("{'a':1}").ok).toBe(false);
    expect(validateJson('{a:1}').ok).toBe(false);
  });

  it('preserves Unicode and escaped newlines', () => {
    const result = formatJson('{"name":"Tiếng Việt 🚀","line":"a\\nb"}');
    expect(result.ok).toBe(true);
    if (result.ok) {
      const parsed = JSON.parse(result.output) as { name: string; line: string };
      expect(parsed.name).toBe('Tiếng Việt 🚀');
      expect(parsed.line).toBe('a\nb');
    }
  });

  it('rejects empty input and input over the limit', () => {
    expect(validateJson('   ').ok).toBe(false);
    const huge = `"${'a'.repeat(JSON_LIMITS.maxBytes)}"`;
    expect(validateJson(huge).ok).toBe(false);
  });

  it('warns above 2 MiB', () => {
    expect(sizeWarning('a'.repeat(2 * 1024 * 1024 + 100))).toContain('Large input');
    expect(sizeWarning('small')).toBeNull();
  });

  it('sorts keys recursively when requested', () => {
    const result = formatJson('{"b":1,"a":{"d":1,"c":2}}', '2', true);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.output).toBe('{\n  "a": {\n    "c": 2,\n    "d": 1\n  },\n  "b": 1\n}');
    }
  });

  it('suggests only conservative fixes', () => {
    expect(suggestJsonFix('{"a":1,}')?.fixed).toBe('{"a":1}');
    expect(suggestJsonFix('{\n// note\n"a":1\n}')?.fixed).not.toContain('// note');
    expect(suggestJsonFix('{"a":1}')).toBeNull();
  });

  it('computes byte length as UTF-8', () => {
    expect(byteLength('abc')).toBe(3);
    expect(byteLength('ế')).toBe(3);
    expect(byteLength('🚀')).toBe(4);
  });

  it('locates errors from position-only messages', () => {
    const result = locateError('{\n  "a": 1,\n}', new SyntaxError('Unexpected token } in JSON at position 12'));
    expect(result.line).toBe(3);
    expect(result.column).toBe(1);
  });

  it('auto-fixes single-quoted strings with a clear note', () => {
    const fix = suggestJsonFix("{'name':'Ana','nested':{'ok':true}}");
    expect(fix).not.toBeNull();
    expect(fix?.notes.join(' ')).toContain('single-quoted');
    expect(JSON.parse(fix?.fixed ?? '')).toEqual({ name: 'Ana', nested: { ok: true } });
  });

  it('generates TypeScript interfaces and types from JSON', () => {
    const result = jsonToTypeScript('{"name":"Ana","age":3,"active":true,"tags":["a"],"meta":{"score":1.5}}');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.output).toContain('export interface Root {');
    expect(result.output).toContain('name: string;');
    expect(result.output).toContain('age: number;');
    expect(result.output).toContain('tags: Array<string>;');
    expect(result.output).toContain('score: number;');
    const arrayResult = jsonToTypeScript('[1,2]', 'Numbers');
    expect(arrayResult.ok && arrayResult.output).toContain('export type Numbers = Array<number>;');
  });

  it('reports structural JSON differences by path', () => {
    const result = diffJsonValues('{"a":1,"b":[1,2],"c":true}', '{"a":2,"b":[1,3,4],"d":"x"}');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.output).toContain('~ $.a: 1 → 2');
    expect(result.output).toContain('~ $.b[1]: 2 → 3');
    expect(result.output).toContain('+ $.b[2] = 4');
    expect(result.output).toContain('- $.c = true');
    expect(result.output).toContain('+ $.d = "x"');
    expect(diffJsonValues('{"a":1}', '{"a":1}').ok).toBe(true);
    if (diffJsonValues('{"a":1}', '{"a":1}').ok) {
      expect((diffJsonValues('{"a":1}', '{"a":1}') as { output: string }).output).toContain('No structural');
    }
    expect(diffJsonValues('{bad', '{}').ok).toBe(false);
  });
});
