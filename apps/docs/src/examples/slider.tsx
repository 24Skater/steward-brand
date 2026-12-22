import { useState } from "react";
import { Volume2 } from "lucide-react";
import { Slider } from "@steward-apps/ui";

export function Basic() {
  return (
    <Slider label="Room temperature" min={60} max={80} defaultValue={70} className="max-w-sm" />
  );
}

/** formatValue changes the text on screen and what a screen reader says. */
export function Currency() {
  const [amount, setAmount] = useState(150);
  return (
    <Slider
      label="Monthly pledge"
      min={0}
      max={500}
      step={25}
      value={amount}
      onValueChange={setAmount}
      formatValue={(value) => `$${value}`}
      marks={["$0", "$250", "$500"]}
      className="max-w-sm"
    />
  );
}

export function WithIcon() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4">
      <Volume2 aria-hidden="true" className="size-5 text-muted-foreground" />
      <Slider aria-label="Volume" defaultValue={60} />
    </div>
  );
}

export function Disabled() {
  return <Slider label="Lights" defaultValue={30} disabled className="max-w-sm" />;
}
