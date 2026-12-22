import type { MouseEvent, ReactNode } from "react";
import { cn } from "@steward-apps/ui";
import { useTheme } from "./theme";

/** Links to "#…" stand in for pages the example doesn't have. */
const ignorePlaceholderLink = (event: MouseEvent) => {
  if ((event.target as Element).closest('a[href^="#"]')) event.preventDefault();
};

interface ScreenFrameProps {
  /** A theme from packages/tokens, or nothing for the plain Steward look */
  product?: string;
  className?: string;
  children: ReactNode;
}

/** Draws an example screen on its product theme, in the site's light or dark mode. */
export const ScreenFrame = ({ product, className, children }: ScreenFrameProps) => (
  <div
    data-panel
    data-theme={useTheme()}
    onClick={ignorePlaceholderLink}
    className={cn("overflow-hidden rounded-xl border border-border shadow-lg", className)}
  >
    <div data-product={product} className="bg-background text-foreground">
      {children}
    </div>
  </div>
);
