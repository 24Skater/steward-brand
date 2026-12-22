import * as React from "react";
import { cn } from "../utils";

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Names the group for screen readers */
  "aria-label": string;
  orientation?: "horizontal" | "vertical";
}

/**
 * Joins related buttons into one control
 *
 * @example
 * ```tsx
 * <ButtonGroup aria-label="Export">
 *   <Button variant="outline">CSV</Button>
 *   <Button variant="outline">PDF</Button>
 * </ButtonGroup>
 * ```
 */
const ButtonGroup = ({ className, orientation = "horizontal", ...props }: ButtonGroupProps) => (
  <div
    role="group"
    className={cn(
      "inline-flex [&>*:focus-visible]:z-10 [&>*]:relative [&>*]:rounded-none",
      orientation === "horizontal"
        ? "[&>*+*]:-ml-px [&>*:first-child]:rounded-l-md [&>*:last-child]:rounded-r-md"
        : "flex-col [&>*+*]:-mt-px [&>*:first-child]:rounded-t-md [&>*:last-child]:rounded-b-md",
      className
    )}
    {...props}
  />
);
ButtonGroup.displayName = "ButtonGroup";

export { ButtonGroup };
