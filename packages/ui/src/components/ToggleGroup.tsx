import * as React from "react";
import { cn } from "../utils";

export interface ToggleOption {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  /** Required when `label` is not text, for example an icon */
  "aria-label"?: string;
}

export interface ToggleGroupProps {
  options: ToggleOption[];
  /** Selected values. Holds at most one value unless `multiple` is set. */
  value: string[];
  onValueChange: (value: string[]) => void;
  /** Let more than one option be on at once */
  multiple?: boolean;
  size?: "sm" | "md";
  /** Names the group for screen readers */
  "aria-label": string;
  className?: string;
}

/**
 * Segmented toggle buttons for switching views or filters
 *
 * @example
 * ```tsx
 * <ToggleGroup
 *   aria-label="View"
 *   options={[{ value: "list", label: "List" }, { value: "grid", label: "Grid" }]}
 *   value={view}
 *   onValueChange={setView}
 * />
 * ```
 */
const ToggleGroup = ({
  options,
  value,
  onValueChange,
  multiple = false,
  size = "md",
  className,
  ...props
}: ToggleGroupProps) => {
  const toggle = (next: string) => {
    if (!multiple) return onValueChange([next]);
    onValueChange(value.includes(next) ? value.filter((v) => v !== next) : [...value, next]);
  };

  return (
    <div
      role="group"
      className={cn(
        "inline-flex max-w-full gap-1 overflow-x-auto rounded-md border border-border bg-surface-muted p-1",
        className
      )}
      {...props}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value.includes(option.value)}
          aria-label={option["aria-label"]}
          disabled={option.disabled}
          onClick={() => toggle(option.value)}
          className={cn(
            "inline-flex shrink-0 items-center justify-center gap-2 rounded-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
            "aria-pressed:bg-primary aria-pressed:text-primary-foreground",
            size === "sm" ? "h-7 px-2.5 text-xs" : "h-8 px-3 text-sm"
          )}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  );
};
ToggleGroup.displayName = "ToggleGroup";

export { ToggleGroup };
