import { useState } from "react";
import { CalendarDays, LayoutGrid, List } from "lucide-react";
import { ToggleGroup } from "@steward-apps/ui";

/** One option is always on. */
export function SwitchView() {
  const [view, setView] = useState(["week"]);
  return (
    <ToggleGroup
      aria-label="Calendar range"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}

/** Any number of options can be on, including none. */
export function Multiple() {
  const [days, setDays] = useState(["sun", "wed"]);
  return (
    <ToggleGroup
      aria-label="Service days"
      multiple
      options={[
        { value: "sun", label: "Sun" },
        { value: "wed", label: "Wed" },
        { value: "fri", label: "Fri" },
        { value: "sat", label: "Sat" },
      ]}
      value={days}
      onValueChange={setDays}
    />
  );
}

export function WithIcons() {
  const [view, setView] = useState(["list"]);
  return (
    <ToggleGroup
      aria-label="Layout"
      options={[
        { value: "list", label: "List", icon: <List /> },
        { value: "grid", label: "Grid", icon: <LayoutGrid /> },
        { value: "calendar", label: "Calendar", icon: <CalendarDays /> },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}

export function Small() {
  const [status, setStatus] = useState(["all"]);
  return (
    <ToggleGroup
      aria-label="Status"
      size="sm"
      options={[
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "archived", label: "Archived", disabled: true },
      ]}
      value={status}
      onValueChange={setStatus}
    />
  );
}
