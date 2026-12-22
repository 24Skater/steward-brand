import * as React from "react";
import { cn } from "../utils";
import { Toast, ToastAction, ToastDescription, ToastProvider, ToastViewport } from "./Toast";

export interface SnackbarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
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
}: SnackbarProps) => (
  <ToastProvider duration={duration}>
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
Snackbar.displayName = "Snackbar";

export { Snackbar };
