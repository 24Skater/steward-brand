import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../utils";

export interface ChipProps {
  children: React.ReactNode;
  /** Icon or small avatar before the text */
  icon?: React.ReactNode;
  /** Makes the chip a toggle, for filters. Use with `onClick`. */
  selected?: boolean;
  onClick?: () => void;
  /** Adds a remove button */
  onRemove?: () => void;
  /** Name for the remove button. Defaults to "Remove" plus the text. */
  removeLabel?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
}

/**
 * Compact, interactive label for filters and picked items. For a status that
 * cannot be clicked, use Badge.
 *
 * @example
 * ```tsx
 * <Chip selected={isOn} onClick={toggle}>Youth</Chip>
 * <Chip onRemove={remove}>Sarah Chen</Chip>
 * ```
 */
const Chip = ({
  children,
  icon,
  selected,
  onClick,
  onRemove,
  removeLabel,
  size = "md",
  disabled = false,
  className,
}: ChipProps) => {
  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring";
  const content = (
    <>
      {icon}
      {children}
    </>
  );
  const inner = cn(
    "inline-flex h-full items-center gap-1.5 rounded-full px-3 [&_svg]:size-3.5",
    onRemove && "pr-1"
  );

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-medium",
        size === "sm" ? "h-6 text-xs" : "h-8 text-sm",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-surface text-foreground",
        onClick && !selected && "hover:bg-surface-muted",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      {onClick ? (
        <button
          type="button"
          aria-pressed={selected}
          disabled={disabled}
          onClick={onClick}
          className={cn(inner, focus)}
        >
          {content}
        </button>
      ) : (
        <span className={inner}>{content}</span>
      )}
      {onRemove && (
        <button
          type="button"
          aria-label={
            removeLabel ?? (typeof children === "string" ? `Remove ${children}` : "Remove")
          }
          disabled={disabled}
          onClick={onRemove}
          className={cn("mr-1 rounded-full p-1 opacity-70 hover:opacity-100", focus)}
        >
          <X className="size-3" />
        </button>
      )}
    </span>
  );
};
Chip.displayName = "Chip";

export { Chip };
