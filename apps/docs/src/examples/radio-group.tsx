import { useState } from "react";
import { Radio, RadioGroup } from "@steward-apps/ui";

export function Basic() {
  return (
    <RadioGroup label="Which service?" defaultValue="11">
      <Radio value="9">9 am</Radio>
      <Radio value="11">11 am</Radio>
      <Radio value="online">Online</Radio>
    </RadioGroup>
  );
}

/** Cards give each option room for a description and a bigger target. */
export function Cards() {
  const [plan, setPlan] = useState("monthly");
  return (
    <RadioGroup
      label="How often would you like to give?"
      variant="card"
      value={plan}
      onValueChange={setPlan}
      className="w-full max-w-sm"
    >
      <Radio value="once" description="One gift, today">
        Once
      </Radio>
      <Radio value="weekly" description="Every Sunday">
        Weekly
      </Radio>
      <Radio value="monthly" description="On the first of the month">
        Monthly
      </Radio>
    </RadioGroup>
  );
}

export function Horizontal() {
  return (
    <RadioGroup label="Attending?" orientation="horizontal" defaultValue="yes">
      <Radio value="yes">Yes</Radio>
      <Radio value="no">No</Radio>
      <Radio value="maybe">Maybe</Radio>
    </RadioGroup>
  );
}

export function Disabled() {
  return (
    <RadioGroup label="Room" defaultValue="chapel">
      <Radio value="chapel">Chapel</Radio>
      <Radio value="hall" disabled description="Booked until noon">
        Fellowship hall
      </Radio>
    </RadioGroup>
  );
}
