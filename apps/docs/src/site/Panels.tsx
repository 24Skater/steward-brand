import type { ReactNode } from "react";
import { cn } from "@steward-apps/ui";

export type PanelView = "both" | "light" | "dark";

export interface PanelsProps {
  view?: PanelView;
  /** Put light above dark instead of beside it */
  wide?: boolean;
  className?: string;
  /** Rendered once per theme, so each copy keeps its own state */
  children: ReactNode;
}

/** Shows the same thing on the light and the dark Steward tokens. */
export const Panels = ({ view = "both", wide = false, className, children }: PanelsProps) => {
  const themes = view === "both" ? (["light", "dark"] as const) : [view];
  return (
    <div className={cn("grid", view === "both" && !wide && "xl:grid-cols-2")}>
      {themes.map((theme) => (
        <div
          key={theme}
          data-panel
          data-theme={theme}
          role="group"
          aria-label={theme === "light" ? "Light mode" : "Dark mode"}
          className={cn(
            "relative flex min-h-40 min-w-0 flex-col items-center justify-center bg-background px-5 py-10 text-foreground sm:px-8",
            className
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
};
