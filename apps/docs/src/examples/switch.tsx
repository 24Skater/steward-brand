import { useId, useState } from "react";
import { Label, Switch } from "@steward-apps/ui";

export function Basic() {
  const id = useId();
  const [on, setOn] = useState(true);
  return (
    <div className="flex items-center gap-3">
      <Switch id={id} checked={on} onCheckedChange={setOn} />
      <Label htmlFor={id}>Online giving</Label>
    </div>
  );
}

/** The usual layout on a settings page. */
export function SettingsRows() {
  const id = useId();
  const settings = [
    { name: "New members", note: "Email the office when someone joins", on: true },
    { name: "Large gifts", note: "Email the treasurer over $1,000", on: true },
    { name: "Weekly summary", note: "Every Monday at 8 am", on: false },
  ];
  return (
    <div className="w-full max-w-sm divide-y divide-border">
      {settings.map((setting, index) => (
        <div key={setting.name} className="flex items-center justify-between gap-6 py-4">
          <div>
            <Label htmlFor={`${id}-${index}`}>{setting.name}</Label>
            <p className="mt-1 text-sm text-muted-foreground">{setting.note}</p>
          </div>
          <Switch id={`${id}-${index}`} defaultChecked={setting.on} />
        </div>
      ))}
    </div>
  );
}

export function Disabled() {
  return (
    <div className="flex gap-4">
      <Switch disabled aria-label="Off and locked" />
      <Switch disabled defaultChecked aria-label="On and locked" />
    </div>
  );
}
