import { useState } from "react";
import { CalendarPlus, HandHeart, UserPlus } from "lucide-react";
import { SpeedDial } from "@steward-apps/ui";

export function Basic() {
  const [last, setLast] = useState("Nothing yet");
  return (
    <div className="flex h-64 flex-col items-center justify-end gap-4">
      <SpeedDial
        aria-label="Create"
        actions={[
          { label: "Member", icon: <UserPlus />, onSelect: () => setLast("New member") },
          { label: "Event", icon: <CalendarPlus />, onSelect: () => setLast("New event") },
          { label: "Gift", icon: <HandHeart />, onSelect: () => setLast("New gift") },
        ]}
      />
      <p className="text-sm text-muted-foreground">Last picked: {last}</p>
    </div>
  );
}

/** In an app, pin it with className="fixed bottom-6 right-6". */
export function OpensSideways() {
  return (
    <div className="flex w-full max-w-sm justify-start">
      <SpeedDial
        aria-label="Create"
        side="right"
        actions={[
          { label: "Member", icon: <UserPlus />, onSelect: () => {} },
          { label: "Gift", icon: <HandHeart />, onSelect: () => {} },
        ]}
      />
    </div>
  );
}
