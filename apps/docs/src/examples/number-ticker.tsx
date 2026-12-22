import { useState } from "react";
import { Button, NumberTicker } from "@steward-apps/ui";

export function Basic() {
  const [run, setRun] = useState(0);
  return (
    <div className="space-y-4 text-center">
      <p className="font-display text-display font-bold">
        <NumberTicker key={run} value={12480} />
      </p>
      <p className="text-sm text-muted-foreground">meals packed this year</p>
      <Button variant="outline" size="sm" onClick={() => setRun(run + 1)}>
        Count again
      </Button>
    </div>
  );
}

export function Currency() {
  return (
    <p className="text-h1 font-semibold">
      <NumberTicker
        value={62000}
        duration={1800}
        format={(value) => `$${Math.round(value).toLocaleString("en-US")}`}
      />
    </p>
  );
}
