import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils";

const gap = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  6: "gap-6",
  8: "gap-8",
  12: "gap-12",
};

// ── Box ───────────────────────────────────────────────────────────────────────

const boxVariants = cva("", {
  variants: {
    surface: {
      none: "",
      surface: "bg-surface text-foreground",
      muted: "bg-surface-muted text-foreground",
      brand: "bg-accent text-accent-foreground",
    },
    padding: { 0: "", 2: "p-2", 4: "p-4", 6: "p-6", 8: "p-8" },
    bordered: { true: "border border-border", false: "" },
    radius: { none: "", sm: "rounded-sm", md: "rounded-md", lg: "rounded-lg" },
  },
  defaultVariants: { surface: "none", padding: 0, bordered: false, radius: "none" },
});

export interface BoxProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof boxVariants> {}

/** Plain block with token-based surface, padding, border and radius */
const Box = ({ surface, padding, bordered, radius, className, ...props }: BoxProps) => (
  <div className={cn(boxVariants({ surface, padding, bordered, radius }), className)} {...props} />
);
Box.displayName = "Box";

// ── Container ─────────────────────────────────────────────────────────────────

const containerSizes = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-none",
};

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Widest the content may get */
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

/** Centers page content and keeps lines readable */
const Container = ({ size = "lg", className, ...props }: ContainerProps) => (
  <div className={cn("mx-auto w-full px-4 sm:px-6", containerSizes[size], className)} {...props} />
);
Container.displayName = "Container";

// ── Stack ─────────────────────────────────────────────────────────────────────

const stackVariants = cva("flex", {
  variants: {
    direction: { column: "flex-col", row: "flex-row" },
    gap,
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
    },
    wrap: { true: "flex-wrap", false: "" },
  },
  defaultVariants: {
    direction: "column",
    gap: 4,
    align: "stretch",
    justify: "start",
    wrap: false,
  },
});

export interface StackProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof stackVariants> {}

/** Lays children out in one line, down or across, with even gaps */
const Stack = ({ direction, gap, align, justify, wrap, className, ...props }: StackProps) => (
  <div
    className={cn(stackVariants({ direction, gap, align, justify, wrap }), className)}
    {...props}
  />
);
Stack.displayName = "Stack";

// ── Grid ──────────────────────────────────────────────────────────────────────

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Fixed number of equal columns. Ignored when `minItemWidth` is set. */
  columns?: number;
  /** Fit as many columns as this width allows, such as "14rem" */
  minItemWidth?: string;
  gap?: keyof typeof gap;
}

/** Equal columns, either a fixed count or as many as fit */
const Grid = ({
  columns = 2,
  minItemWidth,
  gap: gapSize = 4,
  className,
  style,
  ...props
}: GridProps) => (
  <div
    className={cn("grid", gap[gapSize], className)}
    style={{
      gridTemplateColumns: minItemWidth
        ? `repeat(auto-fit, minmax(min(${minItemWidth}, 100%), 1fr))`
        : `repeat(${columns}, minmax(0, 1fr))`,
      ...style,
    }}
    {...props}
  />
);
Grid.displayName = "Grid";

export { Box, Container, Stack, Grid };
