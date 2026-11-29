// The numbers behind Home's charts (spec 140v): clean axis steps and their labels. Pure.

/** Clean tick values (1, 2 or 5 times a power of ten) covering min to max, always including 0. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  const low = Math.min(0, min);
  const high = Math.max(0, max);
  if (low === high) return [0];
  const rough = (high - low) / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = ([1, 2, 5, 10].find((m) => m * power >= rough) ?? 10) * power;
  const ticks: number[] = [];
  for (let v = Math.floor(low / step) * step; v <= Math.ceil(high / step) * step; v += step) {
    ticks.push(Math.round(v));
  }
  return ticks;
}

/**
 * An axis label for an amount in cents: in full under $10,000 (`$2,000`), compact from there
 * (`$40K`, `$1.2M`), with a minus sign for a loss.
 */
export function axisMoney(cents: number): string {
  const dollars = Math.abs(cents) / 100;
  const sign = cents < 0 ? '-' : '';
  const trim = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
  if (dollars >= 1_000_000) return `${sign}$${trim(Math.round(dollars / 100_000) / 10)}M`;
  if (dollars >= 10_000) return `${sign}$${trim(Math.round(dollars / 100) / 10)}K`;
  return `${sign}$${Math.round(dollars).toLocaleString('en-AU')}`;
}

/** Where a value sits between the top and bottom of the plot, in pixels from the top. */
export function scaleY(value: number, ticks: readonly number[], height: number): number {
  const low = ticks[0] ?? 0;
  const high = ticks.at(-1) ?? 0;
  if (high === low) return height;
  return height - ((value - low) / (high - low)) * height;
}
