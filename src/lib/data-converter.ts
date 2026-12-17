/** Shared bidirectional converter engine for JSON<->CSV and JSON<->YAML. */
import {
  csvToJson,
  jsonToCsv,
  type ArrayMode,
  type CsvToJsonOptions,
  type Delimiter,
  type JsonToCsvOptions,
} from './json-csv';
import { jsonToYaml, yamlToJson, type JsonYamlMode } from './json-yaml';

export type DataConverterPair = 'json-csv' | 'json-yaml';
export type DataDirection = 'forward' | 'reverse';

export interface DataConverterOptions {
  jsonToCsv?: Partial<JsonToCsvOptions>;
  csvToJson?: Partial<CsvToJsonOptions>;
  indent?: number;
}

export type DataConversionOutcome =
  | { ok: true; output: string; rows?: number; columns?: number }
  | { ok: false; error: string };

export type ConverterFormat = 'json' | 'csv' | 'yaml';

export const CONVERTER_FORMATS: Record<DataConverterPair, [ConverterFormat, ConverterFormat]> = {
  'json-csv': ['json', 'csv'],
  'json-yaml': ['json', 'yaml'],
};

export function sourceFormat(pair: DataConverterPair, direction: DataDirection): ConverterFormat {
  return CONVERTER_FORMATS[pair][direction === 'forward' ? 0 : 1];
}

export function targetFormat(pair: DataConverterPair, direction: DataDirection): ConverterFormat {
  return CONVERTER_FORMATS[pair][direction === 'forward' ? 1 : 0];
}

export function swapDirection(direction: DataDirection): DataDirection {
  return direction === 'forward' ? 'reverse' : 'forward';
}

export function directionForMode(pair: DataConverterPair, mode: string): DataDirection {
  const source = sourceFormat(pair, 'forward');
  return mode === `${source}-to-${targetFormat(pair, 'forward')}` ? 'forward' : 'reverse';
}

export function modeForDirection(pair: DataConverterPair, direction: DataDirection): string {
  return `${sourceFormat(pair, direction)}-to-${targetFormat(pair, direction)}`;
}

export function convertData(
  pair: DataConverterPair,
  direction: DataDirection,
  input: string,
  options: DataConverterOptions = {},
): DataConversionOutcome {
  if (pair === 'json-csv') {
    return direction === 'forward' ? jsonToCsv(input, options.jsonToCsv) : csvToJson(input, options.csvToJson);
  }
  const indent = options.indent ?? 2;
  return direction === 'forward' ? jsonToYaml(input, indent) : yamlToJson(input, indent);
}

export function convertJsonYamlMode(mode: JsonYamlMode, input: string, indent = 2): DataConversionOutcome {
  const direction: DataDirection = mode === 'json-to-yaml' ? 'forward' : 'reverse';
  return convertData('json-yaml', direction, input, { indent });
}

export type { ArrayMode, Delimiter, JsonToCsvOptions, CsvToJsonOptions };
export type { JsonYamlMode } from './json-yaml';
