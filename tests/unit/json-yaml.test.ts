import { describe, expect, it } from 'vitest';
import { jsonToYaml, yamlToJson } from '../../src/lib/json-yaml';

describe('json yaml conversion', () => {
  it('converts an object to readable YAML', () => {
    const result = jsonToYaml('{"name":"TinkerFern","tools":32,"local":true}');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.output).toContain('name: TinkerFern');
    expect(result.output).toContain('tools: 32');
    expect(result.output).toContain('local: true');
  });

  it('respects the indent option', () => {
    const two = jsonToYaml('{"a":{"b":1}}', 2);
    const four = jsonToYaml('{"a":{"b":1}}', 4);
    expect(two.ok && two.output).toBe('a:\n  b: 1\n');
    expect(four.ok && four.output).toBe('a:\n    b: 1\n');
  });

  it('converts YAML to typed JSON', () => {
    const result = yamlToJson('name: TinkerFern\ntools: 32\nlocal: true\nlist:\n  - one\n  - two\n');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(JSON.parse(result.output)).toEqual({
      name: 'TinkerFern',
      tools: 32,
      local: true,
      list: ['one', 'two'],
    });
  });

  it('rejects invalid JSON and YAML', () => {
    expect(jsonToYaml('{bad').ok).toBe(false);
    expect(yamlToJson('a:\n  b: 1\n c: 2').ok).toBe(false);
  });

  it('rejects multi-document YAML instead of dropping documents', () => {
    const result = yamlToJson('a: 1\n---\nb: 2\n');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('one YAML document');
  });
});
