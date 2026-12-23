import * as React from "react";
import { Plus } from "lucide-react";
import { cn } from "../utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./DropdownMenu";

export interface SpeedDialAction {
  label: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export interface SpeedDialProps {
  actions: SpeedDialAction[];
  /** What the button does, for screen readers */
  "aria-label": string;
  icon?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
}

/**
 * Round button that opens the few most common actions. Position it with
 * `className`, for example `fixed bottom-6 right-6`.
 *
 * @example
 * ```tsx
 * <SpeedDial aria-label="Create" actions={[{ label: "Gift", icon: <Gift />, onSelect: addGift }]} />
 * ```
 */
const SpeedDial = ({
  actions,
  icon = <Plus />,
  side = "top",
  className,
  "aria-label": ariaLabel,
}: SpeedDialProps) => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger
      aria-label={ariaLabel}
      className={cn(
        "group inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
    >
      <span className="transition-transform group-data-[state=open]:rotate-45 [&_svg]:size-6">
        {icon}
      </span>
    </DropdownMenuTrigger>
    <DropdownMenuContent
      side={side}
      sideOffset={12}
      className={cn(
        "flex max-h-none min-w-0 gap-3 overflow-visible border-0 bg-transparent p-0 shadow-none",
        side === "left" || side === "right" ? "flex-row" : "flex-col"
      )}
    >
      {actions.map((action) => (
        <DropdownMenuItem
          key={action.label}
          onSelect={action.onSelect}
          className="gap-2 rounded-full border border-border bg-surface px-4 py-2.5 font-medium text-foreground shadow-md [&_svg]:size-4"
        >
          {action.icon}
          {action.label}
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
SpeedDial.displayName = "SpeedDial";

export { SpeedDial };
