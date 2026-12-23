import * as React from "react";
import { cn } from "../utils";
import { Toast, ToastAction, ToastDescription, ToastProvider, ToastViewport } from "./Toast";

export interface SnackbarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** A new text restarts the time. For JSX, set a new `key` on the Snackbar as well. */
  message: React.ReactNode;
  /** Text of the one optional button, such as "Undo" */
  actionLabel?: string;
  onAction?: () => void;
  /** Milliseconds before it closes by itself. Pauses on hover and focus. */
  duration?: number;
  position?: "left" | "center" | "right";
}

const positionClasses = {
  left: "sm:left-0 sm:right-auto",
  center: "sm:left-1/2 sm:right-auto sm:-translate-x-1/2",
  right: "sm:right-0",
};

/**
 * One-line message at the bottom of the screen, with at most one action. For a
 * title, several messages or status colors, use Toast.
 *
 * @example
 * ```tsx
 * <Snackbar
 *   open={open}
 *   onOpenChange={setOpen}
 *   message="Member archived."
 *   actionLabel="Undo"
 *   onAction={restore}
 * />
 * ```
 */
const Snackbar = ({
  open,
  onOpenChange,
  message,
  actionLabel,
  onAction,
  duration = 6000,
  position = "center",
}: SnackbarProps) => {
  const [shown, setShown] = React.useState({ open, count: 0 });
  if (shown.open !== open) setShown({ open, count: shown.count + (open ? 1 : 0) });

  return (
    // A new key gives each message its own full time and its own announcement.
    <ToastProvider
      key={`${shown.count}-${typeof message === "string" ? message : ""}`}
      duration={duration}
    >
      <Toast
        open={open}
        onOpenChange={onOpenChange}
        className="border-transparent bg-foreground px-4 py-3 text-background"
      >
        <ToastDescription>{message}</ToastDescription>
        {actionLabel && (
          <ToastAction
            altText={actionLabel}
            onClick={onAction}
            className="border-background/30 hover:bg-background/15"
          >
            {actionLabel}
          </ToastAction>
        )}
      </Toast>
      <ToastViewport className={cn("bottom-0 top-auto", positionClasses[position])} />
    </ToastProvider>
  );
};
Snackbar.displayName = "Snackbar";

export { Snackbar };
