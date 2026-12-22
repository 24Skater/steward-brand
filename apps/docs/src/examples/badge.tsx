import { Bell } from "lucide-react";
import { Badge, Button } from "@steward-apps/ui";

export function Variants() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge>New</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Overdue</Badge>
      <Badge variant="outline">Archived</Badge>
    </div>
  );
}

export function InContext() {
  return (
    <ul className="w-full max-w-xs divide-y divide-border text-sm">
      {(
        [
          ["Spring retreat", "Open", "success"],
          ["Youth camp", "Waitlist", "warning"],
          ["Marriage class", "Full", "danger"],
        ] as const
      ).map(([name, status, variant]) => (
        <li key={name} className="flex items-center justify-between py-3">
          {name}
          <Badge variant={variant}>{status}</Badge>
        </li>
      ))}
    </ul>
  );
}

/** Put the count in the button's label too, because the badge itself is hidden. */
export function NotificationCount() {
  return (
    <Button variant="outline" size="icon" aria-label="Notifications, 3 unread" className="relative">
      <Bell />
      <Badge
        variant="danger"
        aria-hidden="true"
        className="absolute -right-2 -top-2 min-w-5 justify-center px-1"
      >
        3
      </Badge>
    </Button>
  );
}
