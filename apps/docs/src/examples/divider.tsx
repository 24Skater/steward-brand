import { Button, Divider } from "@steward-apps/ui";

export function Basic() {
  return (
    <div className="w-full max-w-xs space-y-4 text-sm">
      <p>Service begins at 10 am.</p>
      <Divider />
      <p>Lunch follows in the hall.</p>
    </div>
  );
}

export function WithText() {
  return (
    <div className="w-full max-w-xs space-y-4">
      <Button className="w-full">Sign in with email</Button>
      <Divider>or</Divider>
      <Button variant="outline" className="w-full">
        Send me a link
      </Button>
    </div>
  );
}

export function Vertical() {
  return (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>9 am</span>
      <Divider orientation="vertical" />
      <span>11 am</span>
      <Divider orientation="vertical" />
      <span>Online</span>
    </div>
  );
}
