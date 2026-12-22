import { Badge, Button, Stack } from "@steward-apps/ui";

export function Column() {
  return (
    <Stack gap={2} className="w-full max-w-xs">
      <Button variant="outline">Kids check-in</Button>
      <Button variant="outline">Volunteer sign-in</Button>
      <Button variant="outline">Guest card</Button>
    </Stack>
  );
}

export function Row() {
  return (
    <Stack direction="row" align="center" justify="between" className="w-full max-w-sm">
      <span className="text-sm font-medium">11 am service</span>
      <Badge variant="success">Open</Badge>
    </Stack>
  );
}

export function Wrapping() {
  return (
    <Stack direction="row" gap={2} wrap justify="center" className="max-w-xs">
      {["Prayer", "Worship", "Kids", "Youth", "Missions", "Care"].map((name) => (
        <Badge key={name} variant="outline">
          {name}
        </Badge>
      ))}
    </Stack>
  );
}
