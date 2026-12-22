import { useState } from "react";
import {
  Button,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@steward-apps/ui";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <ToastProvider>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Invite volunteer
      </Button>
      <Toast open={open} onOpenChange={setOpen}>
        <div>
          <ToastTitle>Invitation sent</ToastTitle>
          <ToastDescription>Sarah will get an email in a minute.</ToastDescription>
        </div>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}

/** Pick a status. The words must still make sense without the color. */
export function Statuses() {
  const [shown, setShown] = useState<"success" | "warning" | "destructive">();
  const text = {
    success: { title: "Saved", body: "Donation recorded." },
    warning: { title: "Working offline", body: "We'll sync when you're back." },
    destructive: { title: "Not saved", body: "We couldn't save that. Try again." },
  };
  return (
    <ToastProvider>
      <div className="flex flex-wrap justify-center gap-2">
        {(["success", "warning", "destructive"] as const).map((variant) => (
          <Button
            key={variant}
            variant="outline"
            className="capitalize"
            onClick={() => setShown(variant)}
          >
            {variant}
          </Button>
        ))}
      </div>
      {shown && (
        <Toast key={shown} variant={shown} open onOpenChange={() => setShown(undefined)}>
          <div>
            <ToastTitle>{text[shown].title}</ToastTitle>
            <ToastDescription>{text[shown].body}</ToastDescription>
          </div>
          <ToastClose />
        </Toast>
      )}
      <ToastViewport />
    </ToastProvider>
  );
}

export function WithAction() {
  const [open, setOpen] = useState(false);
  return (
    <ToastProvider>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Export members
      </Button>
      <Toast open={open} onOpenChange={setOpen}>
        <div>
          <ToastTitle>Export ready</ToastTitle>
          <ToastDescription>482 members, one file.</ToastDescription>
        </div>
        <ToastAction altText="Download the export">Download</ToastAction>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}
