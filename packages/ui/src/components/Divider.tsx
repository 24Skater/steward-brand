import * as React from "react";
import { cn } from "../utils";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  /** Text set into the line. Horizontal only. */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Thin line between groups of content
 *
 * @example
 * ```tsx
 * <Divider />
 * <Divider>or</Divider>
 * ```
 */
const Divider = ({ orientation = "horizontal", children, className }: DividerProps) => {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn("w-px self-stretch bg-border", className)}
      />
    );
  }
  if (!children) return <hr className={cn("w-full border-0 border-t border-border", className)} />;
  return (
    <div
      className={cn(
        "flex w-full items-center gap-3 text-xs text-muted-foreground",
        "before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
        className
      )}
    >
      {children}
    </div>
  );
};
Divider.displayName = "Divider";

export { Divider };
