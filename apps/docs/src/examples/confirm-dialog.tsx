import { useState } from "react";
import { Button, ConfirmDialog } from "@steward-apps/ui";

export function Destructive() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>
        Delete member
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete Marcus Lee?"
        description="His profile and attendance will be deleted. This can't be undone."
        confirmLabel="Delete member"
        cancelLabel="Keep"
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Close the month
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        variant="warning"
        title="Close March?"
        description="Nobody can change March gifts after this. An admin can open it again."
        confirmLabel="Close March"
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}
