/** Percentage calculations with explicit denominator handling. */

export type PercentageMode = 'of' | 'share' | 'change';

export type NumericResult = { ok: true; value: number } | { ok: false; error: string };

export function parseNumericInput(raw: string, label = 'Value'): NumericResult {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: `${label} is required.` };
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed)) {
    return { ok: false, error: `${label} must be a number using a decimal dot.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) return { ok: false, error: `${label} is not a finite number.` };
  return { ok: true, value };
}

export function percentOf(percent: number, value: number): number {
  return (percent / 100) * value;
}

export function whatPercent(part: number, whole: number): number | null {
  if (whole === 0) return null;
  return (part / whole) * 100;
}

export function percentChange(from: number, to: number): number | null {
  if (from === 0) return null;
  return ((to - from) / Math.abs(from)) * 100;
}

export function formatNumber(value: number, maxDecimals = 6): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Number(value.toFixed(maxDecimals));
  if (Object.is(rounded, -0)) return '0';
  return String(rounded);
}

export interface PercentageComputation {
  result: number;
  formatted: string;
  formula: string;
  unit: string;
}

export interface PercentageInput {
  mode: PercentageMode;
  first: string;
  second: string;
}

export type PercentageOutcome = { ok: true; value: PercentageComputation } | { ok: false; error: string };

export function computePercentage({ mode, first, second }: PercentageInput): PercentageOutcome {
  const a = parseNumericInput(first, mode === 'of' ? 'Percentage' : mode === 'share' ? 'Part' : 'Starting value');
  if (!a.ok) return a;
  const b = parseNumericInput(second, mode === 'of' ? 'Value' : mode === 'share' ? 'Whole' : 'Ending value');
  if (!b.ok) return b;

  if (mode === 'of') {
    const result = percentOf(a.value, b.value);
    return {
      ok: true,
      value: {
        result,
        formatted: formatNumber(result),
        formula: `${a.value}% × ${b.value} = ${formatNumber(result)}`,
        unit: '',
      },
    };
  }

  if (mode === 'share') {
    const result = whatPercent(a.value, b.value);
    if (result === null) {
      return { ok: false, error: 'Undefined: the whole cannot be zero. A share of zero has no percentage meaning.' };
    }
    return {
      ok: true,
      value: {
        result,
        formatted: `${formatNumber(result)}%`,
        formula: `${a.value} ÷ ${b.value} × 100 = ${formatNumber(result)}%`,
        unit: '%',
      },
    };
  }

  const result = percentChange(a.value, b.value);
  if (result === null) {
    return {
      ok: false,
      error: 'Undefined: percentage change from zero is not meaningful, because the starting value is the denominator.',
    };
  }
  const direction = result > 0 ? 'increase' : result < 0 ? 'decrease' : 'no change';
  return {
    ok: true,
    value: {
      result,
      formatted: `${formatNumber(result)}%`,
      formula: `(${b.value} − ${a.value}) ÷ |${a.value}| × 100 = ${formatNumber(result)}% (${direction})`,
      unit: '%',
    },
  };
}

export const PERCENTAGE_LABELS: Record<PercentageMode, { first: string; second: string; question: string }> = {
  of: { first: 'Percentage (%)', second: 'Value', question: 'What is X% of Y?' },
  share: { first: 'Part', second: 'Whole', question: 'X is what percent of Y?' },
  change: { first: 'Starting value', second: 'Ending value', question: 'What is the percent change from A to B?' },
};
