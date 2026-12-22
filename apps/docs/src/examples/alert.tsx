import { useState } from "react";
import { Alert, AlertDescription, AlertTitle, Button } from "@steward-apps/ui";

export function Variants() {
  return (
    <div className="w-full max-w-md space-y-3">
      <Alert>
        <AlertTitle>Office closed Monday</AlertTitle>
        <AlertDescription>We're back on Tuesday at 9 am.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <AlertTitle>Statements are ready</AlertTitle>
        <AlertDescription>Members can download theirs from their profile.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Import finished</AlertTitle>
        <AlertDescription>482 members were added.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Two volunteers short</AlertTitle>
        <AlertDescription>The 11 am nursery needs two more people.</AlertDescription>
      </Alert>
      <Alert variant="danger">
        <AlertTitle>Card declined</AlertTitle>
        <AlertDescription>Ask the giver to try another card.</AlertDescription>
      </Alert>
    </div>
  );
}

export function WithAction() {
  const [shown, setShown] = useState(true);
  if (!shown) {
    return (
      <Button variant="outline" onClick={() => setShown(true)}>
        Show it again
      </Button>
    );
  }
  return (
    <Alert variant="warning" className="max-w-md">
      <AlertTitle>Your trial ends Friday</AlertTitle>
      <AlertDescription>
        Pick a plan to keep adding members.
        <div className="mt-3 flex gap-2">
          <Button size="sm">See plans</Button>
          <Button size="sm" variant="ghost" onClick={() => setShown(false)}>
            Later
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}

export function TextOnly() {
  return (
    <Alert showIcon={false} className="max-w-md">
      <AlertDescription>Changes save by themselves.</AlertDescription>
    </Alert>
  );
}
