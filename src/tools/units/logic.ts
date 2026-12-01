/** Explicit unit conversion table with SI base units and affine temperature. */

export type UnitCategoryId = 'length' | 'mass' | 'temperature' | 'area' | 'volume' | 'data' | 'speed';

export interface UnitDefinition {
  id: string;
  label: string;
  symbol: string;
  factor?: number;
}

export interface UnitCategory {
  id: UnitCategoryId;
  name: string;
  kind: 'factor' | 'temperature';
  units: UnitDefinition[];
}

export const UNIT_CATEGORIES: UnitCategory[] = [
  {
    id: 'length',
    name: 'Length',
    kind: 'factor',
    units: [
      { id: 'm', label: 'Metre', symbol: 'm', factor: 1 },
      { id: 'km', label: 'Kilometre', symbol: 'km', factor: 1000 },
      { id: 'cm', label: 'Centimetre', symbol: 'cm', factor: 0.01 },
      { id: 'mm', label: 'Millimetre', symbol: 'mm', factor: 0.001 },
      { id: 'mi', label: 'Mile', symbol: 'mi', factor: 1609.344 },
      { id: 'yd', label: 'Yard', symbol: 'yd', factor: 0.9144 },
      { id: 'ft', label: 'Foot', symbol: 'ft', factor: 0.3048 },
      { id: 'in', label: 'Inch', symbol: 'in', factor: 0.0254 },
      { id: 'nmi', label: 'Nautical mile', symbol: 'nmi', factor: 1852 },
    ],
  },
  {
    id: 'mass',
    name: 'Mass',
    kind: 'factor',
    units: [
      { id: 'g', label: 'Gram', symbol: 'g', factor: 1 },
      { id: 'kg', label: 'Kilogram', symbol: 'kg', factor: 1000 },
      { id: 'mg', label: 'Milligram', symbol: 'mg', factor: 0.001 },
      { id: 't', label: 'Metric tonne', symbol: 't', factor: 1_000_000 },
      { id: 'lb', label: 'Pound', symbol: 'lb', factor: 453.59237 },
      { id: 'oz', label: 'Ounce', symbol: 'oz', factor: 28.349523125 },
    ],
  },
  {
    id: 'temperature',
    name: 'Temperature',
    kind: 'temperature',
    units: [
      { id: 'c', label: 'Celsius', symbol: '°C' },
      { id: 'f', label: 'Fahrenheit', symbol: '°F' },
      { id: 'k', label: 'Kelvin', symbol: 'K' },
    ],
  },
  {
    id: 'area',
    name: 'Area',
    kind: 'factor',
    units: [
      { id: 'm2', label: 'Square metre', symbol: 'm²', factor: 1 },
      { id: 'km2', label: 'Square kilometre', symbol: 'km²', factor: 1_000_000 },
      { id: 'cm2', label: 'Square centimetre', symbol: 'cm²', factor: 0.0001 },
      { id: 'ha', label: 'Hectare', symbol: 'ha', factor: 10_000 },
      { id: 'acre', label: 'Acre', symbol: 'ac', factor: 4046.8564224 },
      { id: 'ft2', label: 'Square foot', symbol: 'ft²', factor: 0.09290304 },
      { id: 'yd2', label: 'Square yard', symbol: 'yd²', factor: 0.83612736 },
    ],
  },
  {
    id: 'volume',
    name: 'Volume',
    kind: 'factor',
    units: [
      { id: 'l', label: 'Litre', symbol: 'L', factor: 1 },
      { id: 'ml', label: 'Millilitre', symbol: 'mL', factor: 0.001 },
      { id: 'm3', label: 'Cubic metre', symbol: 'm³', factor: 1000 },
      { id: 'gal', label: 'US gallon', symbol: 'gal', factor: 3.785411784 },
      { id: 'qt', label: 'US quart', symbol: 'qt', factor: 0.946352946 },
      { id: 'pt', label: 'US pint', symbol: 'pt', factor: 0.473176473 },
      { id: 'cup', label: 'US cup', symbol: 'cup', factor: 0.2365882365 },
      { id: 'floz', label: 'US fluid ounce', symbol: 'fl oz', factor: 0.0295735295625 },
    ],
  },
  {
    id: 'data',
    name: 'Data storage',
    kind: 'factor',
    units: [
      { id: 'b', label: 'Byte', symbol: 'B', factor: 1 },
      { id: 'kb', label: 'Kilobyte (decimal)', symbol: 'kB', factor: 1000 },
      { id: 'mb', label: 'Megabyte (decimal)', symbol: 'MB', factor: 1_000_000 },
      { id: 'gb', label: 'Gigabyte (decimal)', symbol: 'GB', factor: 1_000_000_000 },
      { id: 'tb', label: 'Terabyte (decimal)', symbol: 'TB', factor: 1_000_000_000_000 },
      { id: 'kib', label: 'Kibibyte (binary)', symbol: 'KiB', factor: 1024 },
      { id: 'mib', label: 'Mebibyte (binary)', symbol: 'MiB', factor: 1024 ** 2 },
      { id: 'gib', label: 'Gibibyte (binary)', symbol: 'GiB', factor: 1024 ** 3 },
      { id: 'tib', label: 'Tebibyte (binary)', symbol: 'TiB', factor: 1024 ** 4 },
      { id: 'bit', label: 'Bit', symbol: 'bit', factor: 0.125 },
    ],
  },
  {
    id: 'speed',
    name: 'Speed',
    kind: 'factor',
    units: [
      { id: 'mps', label: 'Metres per second', symbol: 'm/s', factor: 1 },
      { id: 'kph', label: 'Kilometres per hour', symbol: 'km/h', factor: 1 / 3.6 },
      { id: 'mph', label: 'Miles per hour', symbol: 'mph', factor: 0.44704 },
      { id: 'knot', label: 'Knot', symbol: 'kn', factor: 1852 / 3600 },
      { id: 'fps', label: 'Feet per second', symbol: 'ft/s', factor: 0.3048 },
    ],
  },
];

export type ConversionResult =
  | { ok: true; value: number; formatted: string; formula: string }
  | { ok: false; error: string };

export function getUnitCategory(id: string): UnitCategory | undefined {
  return UNIT_CATEGORIES.find((category) => category.id === id);
}

export function getUnit(category: UnitCategory, id: string): UnitDefinition | undefined {
  return category.units.find((unit) => unit.id === id);
}

export function parseValue(raw: string): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: 'Enter a value to convert.' };
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed)) {
    return { ok: false, error: 'Enter a number using a decimal dot.' };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) return { ok: false, error: 'That number is too large to convert.' };
  return { ok: true, value };
}

export function formatValue(value: number): string {
  if (!Number.isFinite(value)) return '—';
  if (value === 0) return '0';
  const absolute = Math.abs(value);
  if (absolute < 1e-9 || absolute >= 1e15) {
    return value.toExponential(8).replace(/\.?0+e/, 'e');
  }
  const precise = Number(value.toPrecision(12));
  return String(precise);
}

function temperatureToCelsius(value: number, unit: string): number {
  if (unit === 'f') return ((value - 32) * 5) / 9;
  if (unit === 'k') return value - 273.15;
  return value;
}

function celsiusToTemperature(celsius: number, unit: string): number {
  if (unit === 'f') return (celsius * 9) / 5 + 32;
  if (unit === 'k') return celsius + 273.15;
  return celsius;
}

function absoluteZeroError(unit: string): string {
  if (unit === 'f') return 'Temperature is below absolute zero (−459.67 °F).';
  if (unit === 'k') return 'Temperature is below absolute zero (0 K).';
  return 'Temperature is below absolute zero (−273.15 °C).';
}

export function convertUnit(rawValue: string, categoryId: string, fromId: string, toId: string): ConversionResult {
  const category = getUnitCategory(categoryId);
  if (!category) return { ok: false, error: 'Unknown unit category.' };
  const from = getUnit(category, fromId);
  const to = getUnit(category, toId);
  if (!from || !to) return { ok: false, error: 'Choose a valid source and target unit.' };

  const parsed = parseValue(rawValue);
  if (!parsed.ok) return parsed;

  let result: number;
  if (category.kind === 'temperature') {
    const celsius = temperatureToCelsius(parsed.value, from.id);
    if (celsius < -273.15 - 1e-9) return { ok: false, error: absoluteZeroError(from.id) };
    result = celsiusToTemperature(celsius, to.id);
    if (to.id === 'k' && result < 0) result = 0;
  } else {
    const factorFrom = from.factor ?? 1;
    const factorTo = to.factor ?? 1;
    result = (parsed.value * factorFrom) / factorTo;
  }

  const formula =
    category.kind === 'temperature'
      ? `${formatValue(parsed.value)} ${from.symbol} → ${formatValue(result)} ${to.symbol} (affine conversion)`
      : `1 ${to.symbol} = ${formatValue((from.factor ?? 1) / (to.factor ?? 1))} ${from.symbol}`;

  return { ok: true, value: result, formatted: formatValue(result), formula };
}

export function defaultUnits(categoryId: UnitCategoryId): [string, string] {
  const category = getUnitCategory(categoryId);
  if (!category) return ['', ''];
  const first = category.units[0]?.id ?? '';
  const second = category.units[1]?.id ?? first;
  return [first, second];
}
