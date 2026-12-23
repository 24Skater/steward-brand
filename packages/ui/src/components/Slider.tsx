import * as React from "react";
import { cn } from "../utils";

export interface SliderProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "defaultValue" | "min" | "max"
> {
  /** Visible label. Pass `aria-label` instead when the context already names it. */
  label?: React.ReactNode;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  onValueChange?: (value: number) => void;
  /** Turns the number into display text, such as a currency amount */
  formatValue?: (value: number) => string;
  /** Labels spread evenly under the track */
  marks?: string[];
}

/**
 * Pick a number from a range. Wraps a native range input.
 *
 * @example
 * ```tsx
 * <Slider label="Volume" defaultValue={40} />
 * <Slider label="Pledge" min={0} max={500} step={25} formatValue={(v) => `$${v}`} />
 * ```
 */
const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      label,
      value,
      defaultValue,
      min = 0,
      max = 100,
      onValueChange,
      onChange,
      formatValue = String,
      marks,
      id,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const [inner, setInner] = React.useState(defaultValue ?? min);
    const current = value ?? inner;
    const percent = max > min ? ((current - min) / (max - min)) * 100 : 0;

    return (
      <div className={cn("w-full", className)}>
        {label && (
          <div className="mb-2 flex justify-between gap-4 text-sm">
            <label htmlFor={inputId} className="font-medium text-foreground">
              {label}
            </label>
            <output htmlFor={inputId} className="tabular-nums text-muted-foreground">
              {formatValue(current)}
            </output>
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          type="range"
          min={min}
          max={max}
          value={current}
          aria-valuetext={formatValue(current)}
          onChange={(event) => {
            onChange?.(event);
            setInner(event.target.valueAsNumber);
            onValueChange?.(event.target.valueAsNumber);
          }}
          style={{
            background: `linear-gradient(to right, var(--st-primary) ${percent}%, var(--st-border) ${percent}%)`,
            ...style,
          }}
          className={cn(
            "block h-2 w-full cursor-pointer appearance-none rounded-full",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "[&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:shadow-md",
            "[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-surface [&::-moz-range-thumb]:shadow-md"
          )}
          {...props}
        />
        {marks && (
          <div
            aria-hidden="true"
            className="mt-2 flex justify-between text-xs text-muted-foreground"
          >
            {marks.map((mark, index) => (
              <span key={index}>{mark}</span>
            ))}
          </div>
        )}
      </div>
    );
  }
);
Slider.displayName = "Slider";

export { Slider };
