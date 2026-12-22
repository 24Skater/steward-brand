import { useId, useState } from "react";
import { Checkbox, Label } from "@steward-apps/ui";

export function Basic() {
  const id = useId();
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} defaultChecked />
      <Label htmlFor={id}>Email me a receipt</Label>
    </div>
  );
}

export function Group() {
  const id = useId();
  const [picked, setPicked] = useState(["Greeting"]);
  const toggle = (name: string) =>
    setPicked(picked.includes(name) ? picked.filter((p) => p !== name) : [...picked, name]);
  return (
    <fieldset className="space-y-3">
      <legend className="mb-3 text-sm font-medium">Where would you like to serve?</legend>
      {["Greeting", "Kids check-in", "Coffee bar", "Parking"].map((name) => (
        <div key={name} className="flex items-center gap-2">
          <Checkbox
            id={`${id}-${name}`}
            checked={picked.includes(name)}
            onCheckedChange={() => toggle(name)}
          />
          <Label htmlFor={`${id}-${name}`}>{name}</Label>
        </div>
      ))}
    </fieldset>
  );
}

export function WithDescription() {
  const id = useId();
  return (
    <div className="flex max-w-xs gap-3">
      <Checkbox id={id} aria-describedby={`${id}-note`} className="mt-0.5" />
      <div>
        <Label htmlFor={id}>List my family in the directory</Label>
        <p id={`${id}-note`} className="mt-1 text-sm text-muted-foreground">
          Members will see your names and photo. Your address stays private.
        </p>
      </div>
    </div>
  );
}

export function Disabled() {
  const id = useId();
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} disabled defaultChecked />
      <Label htmlFor={id}>Background check complete</Label>
    </div>
  );
}
