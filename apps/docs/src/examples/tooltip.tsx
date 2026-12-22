import { Printer } from "lucide-react";
import { Button, Tooltip } from "@steward-apps/ui";

/** Hover, or Tab to the button. */
export function Basic() {
  return (
    <Tooltip content="Print name tags">
      <Button variant="outline" size="icon" aria-label="Print name tags">
        <Printer />
      </Button>
    </Tooltip>
  );
}

export function Sides() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side} content={`On the ${side}`} side={side} delayDuration={0}>
          <Button variant="outline" className="w-24 capitalize">
            {side}
          </Button>
        </Tooltip>
      ))}
    </div>
  );
}
