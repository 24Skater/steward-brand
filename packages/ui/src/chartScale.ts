/** Round-number axis ticks that cover every value and always include zero. */
export function getTicks(values: number[], count = 4): number[] {
  const finite = values.filter(Number.isFinite);
  const min = Math.min(0, ...finite);
  const max = Math.max(0, ...finite);
  if (min === max) return [0, 1];

  const rough = (max - min) / count;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * magnitude >= rough) ?? 10) * magnitude;

  const first = Math.floor(min / step);
  const last = Math.ceil(max / step);
  // Multiplying whole steps, then trimming, avoids drift such as 0.30000000000000004.
  return Array.from({ length: last - first + 1 }, (_, i) =>
    Number(((first + i) * step).toPrecision(12))
  );
}

// Used only when the installed tokens package is older than the chart colors.
const fallbacks = ["#b97f08", "#2563eb", "#0e9f6e", "#7c5cd6", "#d9573f"];

/** Past the fifth series, colors stop being tellable apart, so the rest share one neutral. */
export function chartColor(index: number): string {
  const fallback = fallbacks[index];
  return fallback ? `var(--st-chart${index + 1}, ${fallback})` : "var(--st-muted)";
}
