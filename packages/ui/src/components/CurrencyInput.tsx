import * as React from "react";
import { cn } from "../utils";

// ── CurrencyInput ─────────────────────────────────────────────────────────────

export interface CurrencyInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value" | "type"
> {
  /** The amount, such as 12.5 for $12.50. Negative amounts can be typed when `min` is negative. */
  value?: number;
  /** Runs with the typed amount when the user leaves the field or presses Enter. */
  onChange?: (value: number) => void;
  /** Currency symbol displayed as a prefix. Default "$". */
  symbol?: string;
  /** Number of decimal places to display. Default 2. */
  decimals?: number;
  /** Locale for number formatting. Default "en-US". */
  locale?: string;
}

function formatDisplay(value: number, decimals: number, locale: string): string {
  return value.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

interface LocaleMarks {
  /** Between whole and part, such as "," in "12,50" */
  decimal: string;
  /** Between thousands, such as "." in "1.234" */
  group?: string;
  /** Zero to nine, for locales that do not write them 0-9 */
  digits: string[];
}

function marksOf(locale: string): LocaleMarks {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
  const digit = new Intl.NumberFormat(locale, { useGrouping: false });
  return {
    decimal: parts.find((part) => part.type === "decimal")?.value ?? ".",
    group: parts.find((part) => part.type === "group")?.value,
    digits: Array.from({ length: 10 }, (_, i) => digit.format(i)),
  };
}

/** Keeps 0-9, both decimal marks, and a leading minus when negatives are allowed. */
function cleanRaw(raw: string, { decimal, digits }: LocaleMarks, allowNegative: boolean): string {
  const kept = [...raw.replace(/\u2212/g, "-")]
    .map((char) => (digits.includes(char) ? String(digits.indexOf(char)) : char))
    .filter((char) => /[0-9.-]/.test(char) || char === decimal)
    .join("");
  return kept.replace(allowNegative ? /(?!^)-/g : /-/g, "");
}

function parseRaw(raw: string, { decimal, group }: LocaleMarks): number {
  // Where "." groups thousands, "1.234" is 1234. "12.50" can only be a price from a number pad.
  const dotGroups = group === "." && (raw.includes(decimal) || /^-?\d{1,3}(\.\d{3})+$/.test(raw));
  const parsed = parseFloat((dotGroups ? raw.replace(/\./g, "") : raw).replace(decimal, "."));
  return isNaN(parsed) ? 0 : parsed;
}

function toRaw(value: number, { decimal }: LocaleMarks): string {
  return value === 0 ? "" : String(value).replace(".", decimal);
}

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  (
    {
      value = 0,
      onChange,
      symbol = "$",
      decimals = 2,
      locale = "en-US",
      className,
      onBlur,
      onFocus,
      onKeyDown,
      disabled,
      ...props
    },
    ref
  ) => {
    const [focused, setFocused] = React.useState(false);
    const [raw, setRaw] = React.useState("");
    // Passing through the field must not report an amount nobody typed.
    const edited = React.useRef(false);
    const marks = React.useMemo(() => marksOf(locale), [locale]);

    // Enter saves without leaving the field, so the form can change the amount meanwhile.
    React.useEffect(() => {
      if (!edited.current) setRaw(toRaw(value, marks));
    }, [value, marks]);

    const commit = () => {
      if (!edited.current) return;
      edited.current = false;
      onChange?.(parseRaw(raw, marks));
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(true);
      setRaw(toRaw(value, marks));
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(false);
      commit();
      onBlur?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(e);
      // Enter submits a form without leaving the field first.
      if (e.key === "Enter") commit();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      edited.current = true;
      setRaw(cleanRaw(e.target.value, marks, value < 0 || Number(props.min) < 0));
    };

    return (
      <div className={cn("relative flex items-center", className)}>
        <span
          className={cn(
            "pointer-events-none absolute left-3 select-none text-sm",
            disabled ? "text-muted-foreground/50" : "text-muted-foreground"
          )}
          aria-hidden
        >
          {symbol}
        </span>
        <input
          {...props}
          ref={ref}
          type="text"
          inputMode="decimal"
          value={focused ? raw : formatDisplay(value, decimals, locale)}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className={cn(
            "flex h-10 w-full rounded-md border border-input bg-background",
            "pl-7 pr-3 py-2 text-sm text-foreground shadow-sm",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "placeholder:text-muted-foreground"
          )}
        />
      </div>
    );
  }
);
CurrencyInput.displayName = "CurrencyInput";

export { CurrencyInput };
