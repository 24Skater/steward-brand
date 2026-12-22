import { useState } from "react";
import { Button, Snackbar } from "@steward-apps/ui";

export function WithUndo() {
  const [archived, setArchived] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant="outline"
        disabled={archived}
        onClick={() => {
          setArchived(true);
          setOpen(true);
        }}
      >
        {archived ? "Archived" : "Archive member"}
      </Button>
      <Snackbar
        open={open}
        onOpenChange={setOpen}
        message="Member archived."
        actionLabel="Undo"
        onAction={() => setArchived(false)}
      />
    </>
  );
}

export function Positions() {
  const [position, setPosition] = useState<"left" | "center" | "right">("left");
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex gap-2">
        {(["left", "center", "right"] as const).map((side) => (
          <Button
            key={side}
            variant="outline"
            className="capitalize"
            onClick={() => {
              setPosition(side);
              setOpen(true);
            }}
          >
            {side}
          </Button>
        ))}
      </div>
      <Snackbar
        open={open}
        onOpenChange={setOpen}
        position={position}
        duration={3000}
        message="Link copied."
      />
    </>
  );
}
