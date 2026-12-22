import { useState } from "react";
import { Button, Stepper } from "@steward-apps/ui";

/** Finished steps can be clicked to go back. */
export function Setup() {
  const steps = [
    { label: "Church" },
    { label: "Campuses" },
    { label: "Team" },
    { label: "Giving" },
  ];
  const [current, setCurrent] = useState(1);
  return (
    <div className="w-full max-w-2xl space-y-8">
      <Stepper steps={steps} current={current} onStepClick={setCurrent} />
      <div className="flex justify-between">
        <Button variant="outline" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          Back
        </Button>
        <Button disabled={current === steps.length} onClick={() => setCurrent(current + 1)}>
          {current >= steps.length - 1 ? "Finish" : "Next"}
        </Button>
      </div>
    </div>
  );
}

/** Better on phones, and when steps need a description. */
export function Vertical() {
  return (
    <Stepper
      orientation="vertical"
      className="max-w-xs"
      current={2}
      steps={[
        { label: "Application", description: "Received March 3" },
        { label: "Background check", description: "Cleared March 9" },
        { label: "Interview", description: "Thursday at 4 pm" },
        { label: "First Sunday", description: "With a mentor" },
      ]}
    />
  );
}
