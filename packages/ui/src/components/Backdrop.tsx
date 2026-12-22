import * as React from "react";
import { cn } from "../utils";

export interface BackdropProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  /** Cover the nearest positioned parent instead of the whole screen */
  contained?: boolean;
  /** Blur what is behind */
  blur?: boolean;
}

/**
 * Dims what is behind it while work finishes. For anything the user must
 * answer, use Dialog, which also traps focus.
 *
 * @example
 * ```tsx
 * <Backdrop open={saving}><Spinner size="xl" label="Saving…" /></Backdrop>
 * ```
 */
const Backdrop = ({ open, contained = false, blur = false, className, ...props }: BackdropProps) =>
  open ? (
    <div
      className={cn(
        "inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/60 text-white animate-in",
        contained ? "absolute rounded-[inherit]" : "fixed",
        blur && "backdrop-blur-sm",
        className
      )}
      {...props}
    />
  ) : null;
Backdrop.displayName = "Backdrop";

export { Backdrop };
