import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "../utils";

export interface Step {
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: Step[];
  /** Index of the step in progress. Use `steps.length` when all are done. */
  current: number;
  orientation?: "horizontal" | "vertical";
  /** Makes finished steps clickable */
  onStepClick?: (index: number) => void;
  className?: string;
}

/**
 * Shows progress through a fixed set of steps
 *
 * @example
 * ```tsx
 * <Stepper steps={[{ label: "Church" }, { label: "Campus" }]} current={1} />
 * ```
 */
const Stepper = ({
  steps,
  current,
  orientation = "horizontal",
  onStepClick,
  className,
}: StepperProps) => {
  const isVertical = orientation === "vertical";
  return (
    <ol className={cn("flex w-full", isVertical && "flex-col", className)}>
      {steps.map((step, index) => {
        const isDone = index < current;
        const isLast = index === steps.length - 1;
        const marker = (
          <span
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold",
              isDone && "border-primary bg-primary text-primary-foreground",
              index === current && "border-primary bg-surface text-foreground",
              index > current && "border-border bg-surface text-muted-foreground"
            )}
          >
            {isDone ? <Check aria-hidden="true" className="size-4" /> : index + 1}
            {isDone && <span className="sr-only">Completed: </span>}
          </span>
        );
        const text = (
          <span className={cn("block", isVertical ? "pb-8 pt-1" : "mt-2 pr-3")}>
            <span
              className={cn(
                "block text-sm font-medium",
                index > current ? "text-muted-foreground" : "text-foreground"
              )}
            >
              {step.label}
            </span>
            {step.description && (
              <span className="block text-xs text-muted-foreground">{step.description}</span>
            )}
          </span>
        );
        const line = !isLast && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute",
              isDone ? "bg-primary" : "bg-border",
              isVertical ? "bottom-0 left-[15px] top-8 w-0.5" : "left-8 right-0 top-[15px] h-0.5"
            )}
          />
        );
        const layout = cn("block text-left", isVertical && "flex gap-3");

        return (
          <li
            key={step.label}
            aria-current={index === current ? "step" : undefined}
            className={cn("relative", !isVertical && (isLast ? "shrink-0" : "flex-1"))}
          >
            {line}
            {isDone && onStepClick ? (
              <button
                type="button"
                onClick={() => onStepClick(index)}
                className={cn(
                  layout,
                  "rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                )}
              >
                {marker}
                {text}
              </button>
            ) : (
              <div className={layout}>
                {marker}
                {text}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
};
Stepper.displayName = "Stepper";

export { Stepper };
