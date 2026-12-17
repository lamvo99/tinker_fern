import { describe, expect, it } from 'vitest';
import {
  convertData,
  convertJsonYamlMode,
  sourceFormat,
  swapDirection,
  targetFormat,
} from '../../src/lib/data-converter';

describe('shared bidirectional data converter engine', () => {
  it('converts JSON<->CSV in both directions with options', () => {
    const csv = convertData('json-csv', 'forward', '[{"a":1,"b":"x,y"}]', { jsonToCsv: { delimiter: ';' } });
    expect(csv.ok).toBe(true);
    if (!csv.ok) return;
    expect(csv.output).toContain('a;b');
    expect(csv.rows).toBe(1);
    const json = convertData('json-csv', 'reverse', 'a;b\n1;2', { csvToJson: { delimiter: ';', inferTypes: true } });
    expect(json.ok).toBe(true);
    if (!json.ok) return;
    expect(JSON.parse(json.output)).toEqual([{ a: 1, b: 2 }]);
  });

  it('converts JSON<->YAML in both directions', () => {
    const yaml = convertData('json-yaml', 'forward', '{"name":"TinkerFern","local":true}');
    expect(yaml.ok).toBe(true);
    if (!yaml.ok) return;
    expect(yaml.output).toContain('name: TinkerFern');
    const json = convertJsonYamlMode('yaml-to-json', yaml.output);
    expect(json.ok).toBe(true);
    if (!json.ok) return;
    expect(JSON.parse(json.output)).toEqual({ name: 'TinkerFern', local: true });
  });

  it('reports errors clearly and swaps direction/format labels', () => {
    const bad = convertData('json-csv', 'forward', '{bad');
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toContain('Invalid JSON');
    expect(sourceFormat('json-csv', 'forward')).toBe('json');
    expect(targetFormat('json-csv', 'forward')).toBe('csv');
    expect(sourceFormat('json-csv', swapDirection('forward'))).toBe('csv');
    expect(sourceFormat('json-yaml', swapDirection('forward'))).toBe('yaml');
    expect(targetFormat('json-yaml', swapDirection('forward'))).toBe('json');
  });
});
