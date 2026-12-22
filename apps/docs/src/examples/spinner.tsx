import { Button, Spinner } from "@steward-apps/ui";

export function Sizes() {
  return (
    <div className="flex items-center gap-6">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Spinner key={size} size={size} />
      ))}
    </div>
  );
}

/** Takes the text color around it. */
export function WithText() {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      <Spinner size="sm" label="Loading members" />
      <span aria-hidden="true">Loading members…</span>
    </div>
  );
}

export function InAButton() {
  return <Button loading>Sending</Button>;
}
