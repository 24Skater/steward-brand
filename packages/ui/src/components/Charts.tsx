import * as React from "react";
import { chartColor, getTicks } from "../chartScale";
import { cn } from "../utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./Table";

export interface ChartSeries {
  /** Key to read from each data row */
  key: string;
  label: string;
}

export type ChartRow = { label: string } & Record<string, string | number>;

interface ChartBaseProps {
  /** One row per position on the horizontal axis. `label` names the position. */
  data: ChartRow[];
  /** Up to five. More are drawn in one neutral color. */
  series: ChartSeries[];
  /** What the chart shows, for screen readers */
  "aria-label": string;
  formatValue?: (value: number) => string;
  /** Plot height in pixels */
  height?: number;
  className?: string;
}

const defaultFormat = (value: number) => value.toLocaleString("en-US");

function readValue(row: ChartRow, key: string): number {
  const value = Number(row[key]);
  return Number.isFinite(value) ? value : 0;
}

const Swatch = ({ color, line = false }: { color: string; line?: boolean }) => (
  <span
    aria-hidden="true"
    className={cn("inline-block shrink-0 rounded-[2px]", line ? "h-0.5 w-3" : "size-2.5")}
    style={{ background: color }}
  />
);

// ── ChartFrame (internal) ─────────────────────────────────────────────────────

interface ChartFrameProps extends ChartBaseProps {
  ticks: number[];
  lineKeys?: boolean;
  /** Draws the marks. `scale` gives the percent from the bottom for a value. */
  children: (scale: (value: number) => number, hovered: number | null) => React.ReactNode;
}

const ChartFrame = ({
  data,
  series,
  ticks,
  lineKeys,
  formatValue = defaultFormat,
  height = 240,
  className,
  children,
  "aria-label": ariaLabel,
}: ChartFrameProps) => {
  const [hovered, setHovered] = React.useState<number | null>(null);
  const low = ticks[0] ?? 0;
  const high = ticks[ticks.length - 1] ?? 1;
  const scale = (value: number) => ((value - low) / (high - low)) * 100;
  const row = hovered === null ? undefined : data[hovered];
  // On long axes, show every nth label so they never collide.
  const labelEvery = Math.ceil(data.length / 8);

  return (
    <figure aria-label={ariaLabel} className={cn("w-full text-foreground", className)}>
      {series.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {series.map((s, i) => (
            <span key={s.key} className="inline-flex items-center gap-1.5">
              <Swatch color={chartColor(i)} line={lineKeys} />
              {s.label}
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-2 text-xs tabular-nums text-muted-foreground">
        <div aria-hidden="true" className="grid text-right" style={{ height }}>
          {ticks.map((tick) => (
            <span
              key={tick}
              className="relative col-start-1 row-start-1 h-4 self-end"
              style={{ bottom: `calc(${(scale(tick) / 100) * height}px - 8px)` }}
            >
              {formatValue(tick)}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative" style={{ height }} onPointerLeave={() => setHovered(null)}>
            {ticks.map((tick) => (
              <div
                key={tick}
                aria-hidden="true"
                className={cn("absolute inset-x-0 h-px", tick === 0 ? "bg-muted" : "bg-border")}
                style={{ bottom: `${scale(tick)}%` }}
              />
            ))}

            {children(scale, hovered)}

            <div className="absolute inset-0 flex">
              {data.map((d, i) => (
                <div
                  key={i}
                  role="img"
                  tabIndex={0}
                  aria-label={`${d.label}: ${series
                    .map((s) => `${s.label} ${formatValue(readValue(d, s.key))}`)
                    .join(", ")}`}
                  onPointerEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className="h-full flex-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                />
              ))}
            </div>

            {row && hovered !== null && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 z-10 min-w-32 rounded-md border border-border bg-surface p-2.5 shadow-lg"
                style={
                  hovered < data.length / 2
                    ? { left: `calc(${((hovered + 1) / data.length) * 100}% + 4px)` }
                    : { right: `calc(${((data.length - hovered) / data.length) * 100}% + 4px)` }
                }
              >
                <p className="mb-1.5 text-muted-foreground">{row.label}</p>
                {series.map((s, i) => (
                  <p key={s.key} className="flex items-center gap-2 whitespace-nowrap leading-5">
                    <Swatch color={chartColor(i)} line />
                    <strong className="text-foreground">
                      {formatValue(readValue(row, s.key))}
                    </strong>
                    {series.length > 1 && s.label}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div aria-hidden="true" className="mt-2 flex">
            {data.map((d, i) => (
              <span
                key={i}
                className="min-w-0 flex-1 overflow-visible whitespace-nowrap text-center"
              >
                {i % labelEvery === 0 && <span className="-mx-4">{d.label}</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      <details className="mt-3 text-xs text-muted-foreground">
        <summary className="w-fit cursor-pointer rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          View as table
        </summary>
        <Table className="mt-2 text-foreground">
          <TableHeader>
            <TableRow>
              <TableHead>
                <span className="sr-only">Label</span>
              </TableHead>
              {series.map((s) => (
                <TableHead key={s.key}>{s.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((d, i) => (
              <TableRow key={i}>
                <TableCell>{d.label}</TableCell>
                {series.map((s) => (
                  <TableCell key={s.key}>{formatValue(readValue(d, s.key))}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </details>
    </figure>
  );
};

// ── BarChart ──────────────────────────────────────────────────────────────────

export interface BarChartProps extends ChartBaseProps {
  /** Stack the series instead of placing them side by side. Values must not be negative. */
  stacked?: boolean;
}

/**
 * Compare amounts across categories
 *
 * @example
 * ```tsx
 * <BarChart
 *   aria-label="Attendance by service"
 *   data={[{ label: "Jan", early: 120, late: 210 }]}
 *   series={[{ key: "early", label: "9 am" }, { key: "late", label: "11 am" }]}
 * />
 * ```
 */
const BarChart = ({ stacked = false, ...props }: BarChartProps) => {
  const { data, series } = props;
  const ticks = getTicks(
    data.flatMap((row) => {
      const values = series.map((s) => readValue(row, s.key));
      return stacked ? [values.reduce((sum, v) => sum + v, 0)] : values;
    })
  );

  return (
    <ChartFrame {...props} ticks={ticks}>
      {(scale, hovered) => (
        <div aria-hidden="true" className="absolute inset-0 flex">
          {data.map((row, rowIndex) => {
            let base = 0;
            return (
              <div
                key={rowIndex}
                className={cn(
                  "relative flex h-full flex-1 justify-center gap-0.5 px-1 transition-opacity",
                  hovered !== null && hovered !== rowIndex && "opacity-50"
                )}
              >
                {series.map((s, i) => {
                  const value = readValue(row, s.key);
                  const from = stacked ? base : Math.min(0, value);
                  const to = stacked ? base + value : Math.max(0, value);
                  if (stacked) base += value;
                  const isTop = !stacked || i === series.length - 1;
                  return (
                    <div
                      key={s.key}
                      className={cn(
                        "max-w-6",
                        stacked ? "absolute w-[calc(100%-8px)]" : "relative flex-1",
                        isTop && (value < 0 ? "rounded-b-[4px]" : "rounded-t-[4px]")
                      )}
                      style={{
                        background: chartColor(i),
                        height: `calc(${scale(to) - scale(from)}% - ${stacked && i > 0 ? 2 : 0}px)`,
                        ...(stacked
                          ? { bottom: `calc(${scale(from)}% + ${i > 0 ? 2 : 0}px)` }
                          : { top: `${100 - scale(to)}%` }),
                      }}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </ChartFrame>
  );
};
BarChart.displayName = "BarChart";

// ── LineChart ─────────────────────────────────────────────────────────────────

export interface LineChartProps extends ChartBaseProps {
  /** Tint the space under each line */
  area?: boolean;
}

/**
 * Show change over time
 *
 * @example
 * ```tsx
 * <LineChart
 *   aria-label="Weekly giving"
 *   data={[{ label: "May 4", giving: 8200 }]}
 *   series={[{ key: "giving", label: "Giving" }]}
 *   area
 * />
 * ```
 */
const LineChart = ({ area = false, ...props }: LineChartProps) => {
  const { data, series } = props;
  const ticks = getTicks(data.flatMap((row) => series.map((s) => readValue(row, s.key))));
  const x = (index: number) => ((index + 0.5) / data.length) * 100;

  return (
    <ChartFrame {...props} ticks={ticks} lineKeys>
      {(scale, hovered) => (
        <div aria-hidden="true" className="absolute inset-0">
          {hovered !== null && (
            <div className="absolute inset-y-0 w-px bg-muted" style={{ left: `${x(hovered)}%` }} />
          )}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
          >
            {series.map((s, i) => {
              const points = data.map(
                (row, index) => `${x(index)},${100 - scale(readValue(row, s.key))}`
              );
              const zero = 100 - scale(0);
              return (
                <g key={s.key}>
                  {area && points.length > 0 && (
                    <polygon
                      points={`${x(0)},${zero} ${points.join(" ")} ${x(data.length - 1)},${zero}`}
                      fill={chartColor(i)}
                      opacity={0.1}
                    />
                  )}
                  <polyline
                    points={points.join(" ")}
                    fill="none"
                    stroke={chartColor(i)}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
          </svg>
          {series.map((s, i) => {
            const index = hovered ?? data.length - 1;
            const row = data[index];
            return (
              row && (
                <span
                  key={s.key}
                  className="absolute size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full ring-2 ring-surface"
                  style={{
                    left: `${x(index)}%`,
                    bottom: `${scale(readValue(row, s.key))}%`,
                    background: chartColor(i),
                  }}
                />
              )
            );
          })}
        </div>
      )}
    </ChartFrame>
  );
};
LineChart.displayName = "LineChart";

// ── DonutChart ────────────────────────────────────────────────────────────────

export interface DonutChartProps {
  /** Parts of the whole, largest first. Negative values are left out. */
  data: { label: string; value: number }[];
  /** What the chart shows, for screen readers */
  "aria-label": string;
  formatValue?: (value: number) => string;
  /** Small text under the total */
  centerLabel?: string;
  className?: string;
}

/**
 * Show how a total splits into up to five parts
 *
 * @example
 * ```tsx
 * <DonutChart
 *   aria-label="Giving by fund"
 *   data={[{ label: "General", value: 8200 }, { label: "Missions", value: 2100 }]}
 * />
 * ```
 */
const DonutChart = ({
  data,
  formatValue = defaultFormat,
  centerLabel = "Total",
  className,
  "aria-label": ariaLabel,
}: DonutChartProps) => {
  const parts = data.filter((d) => d.value > 0);
  const total = parts.reduce((sum, d) => sum + d.value, 0);
  const gap = parts.length > 1 ? 0.8 : 0;
  let offset = 0;

  return (
    <figure
      aria-label={ariaLabel}
      className={cn("flex flex-wrap items-center gap-6 text-foreground", className)}
    >
      <div className="relative size-44 shrink-0">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full -rotate-90">
          {total === 0 && (
            <circle cx="50" cy="50" r="42" fill="none" strokeWidth="12" stroke="var(--st-border)" />
          )}
          {parts.map((d, i) => {
            const share = (d.value / total) * 100;
            const start = offset;
            offset += share;
            return (
              <circle
                key={i}
                cx="50"
                cy="50"
                r="42"
                fill="none"
                pathLength={100}
                strokeWidth="12"
                stroke={chartColor(i)}
                strokeDasharray={`${Math.max(share - gap, 0.2)} 100`}
                strokeDashoffset={-start}
              >
                <title>{`${d.label}: ${formatValue(d.value)}`}</title>
              </circle>
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-semibold">{formatValue(total)}</span>
          <span className="text-xs text-muted-foreground">{centerLabel}</span>
        </div>
      </div>
      <ul className="min-w-40 flex-1 space-y-2 text-sm">
        {parts.map((d, i) => (
          <li key={i} className="flex items-center gap-2">
            <Swatch color={chartColor(i)} />
            <span className="flex-1 text-muted-foreground">{d.label}</span>
            <span className="font-medium tabular-nums">{formatValue(d.value)}</span>
            <span className="w-10 text-right tabular-nums text-muted-foreground">
              {Math.round((d.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
};
DonutChart.displayName = "DonutChart";

// ── Sparkline ─────────────────────────────────────────────────────────────────

export interface SparklineProps {
  values: number[];
  /** What the trend shows, for screen readers */
  "aria-label": string;
  className?: string;
}

/**
 * Word-sized trend line without axes
 *
 * @example
 * ```tsx
 * <Sparkline aria-label="Attendance, rising" values={[210, 224, 219, 240]} />
 * ```
 */
const Sparkline = ({ values: given, className, "aria-label": ariaLabel }: SparklineProps) => {
  const values = given.filter(Number.isFinite);
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  // One value has no trend, so draw it flat.
  const points = (values.length === 1 ? [...values, ...values] : values)
    .map((v, i, all) => `${(i / (all.length - 1)) * 100},${28 - ((v - min) / range) * 24}`)
    .join(" ");
  return (
    <svg
      role="img"
      aria-label={ariaLabel}
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className={cn("h-8 w-24 text-chart-1", className)}
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};
Sparkline.displayName = "Sparkline";

// ── StatCard ──────────────────────────────────────────────────────────────────

export interface StatCardProps {
  label: string;
  value: React.ReactNode;
  /** Change in percent. The sign picks the arrow. */
  change?: number;
  /** What the change is measured against */
  changeLabel?: string;
  /** Sparkline or icon at the end */
  children?: React.ReactNode;
  className?: string;
}

/**
 * One headline number
 *
 * @example
 * ```tsx
 * <StatCard label="Weekly giving" value="$12,480" change={8} changeLabel="vs last week" />
 * ```
 */
const StatCard = ({ label, value, change, changeLabel, children, className }: StatCardProps) => {
  // "5 up from 0" has no percentage, so there is nothing to show.
  const percent = Number.isFinite(change) ? Math.round(change! * 10) / 10 : undefined;

  return (
    <div
      className={cn(
        "flex items-end justify-between gap-4 rounded-lg border border-border bg-surface p-5 text-foreground shadow-sm",
        className
      )}
    >
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">{value}</p>
        {percent !== undefined && (
          <p className="mt-1 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              <span aria-hidden="true">{percent > 0 ? "↑" : percent < 0 ? "↓" : "→"} </span>
              <span className="sr-only">
                {percent > 0 ? "Up " : percent < 0 ? "Down " : "No change, "}
              </span>
              {Math.abs(percent)}%
            </span>{" "}
            {changeLabel}
          </p>
        )}
      </div>
      {children}
    </div>
  );
};
StatCard.displayName = "StatCard";

export { BarChart, LineChart, DonutChart, Sparkline, StatCard };
