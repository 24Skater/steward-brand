import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils";

const typographyVariants = cva("", {
  variants: {
    variant: {
      display: "font-display text-display font-bold tracking-tight",
      h1: "text-h1 font-semibold tracking-tight",
      h2: "text-h2 font-semibold",
      h3: "text-h3 font-medium",
      body: "text-body",
      small: "text-small",
      caption: "text-caption",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      danger: "text-danger",
    },
  },
  defaultVariants: { variant: "body", tone: "default" },
});

const defaultElements = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  body: "p",
  small: "p",
  caption: "p",
} as const;

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof typographyVariants> {
  /** Element to render, when the look and the heading level differ */
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div" | "blockquote";
}

/**
 * Text in the Steward type scale
 *
 * @example
 * ```tsx
 * <Typography variant="h1">Sunday services</Typography>
 * <Typography variant="small" tone="muted">Updated today</Typography>
 * ```
 */
const Typography = ({ variant, tone, as, className, ...props }: TypographyProps) => {
  const Comp = as ?? defaultElements[variant ?? "body"];
  return <Comp className={cn(typographyVariants({ variant, tone }), className)} {...props} />;
};
Typography.displayName = "Typography";

export { Typography, typographyVariants };
