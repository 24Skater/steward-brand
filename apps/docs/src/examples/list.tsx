import { useState } from "react";
import { CalendarDays, ChevronRight, Heart, Settings } from "lucide-react";
import { Avatar, AvatarFallback, Badge, List, ListItem } from "@steward-apps/ui";

export function People() {
  const people = [
    { name: "Sarah Chen", role: "Kids ministry", time: "9:42" },
    { name: "Marcus Lee", role: "Worship", time: "9:38" },
    { name: "Ana Alvarez", role: "Hospitality", time: "9:15" },
  ];
  return (
    <List divided bordered className="max-w-sm">
      {people.map((person) => (
        <ListItem
          key={person.name}
          leading={
            <Avatar size="sm">
              <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
            </Avatar>
          }
          title={person.name}
          description={person.role}
          trailing={person.time}
        />
      ))}
    </List>
  );
}

/** Rows with an href are links. */
export function Links() {
  return (
    <List divided className="max-w-sm">
      <ListItem
        href="#Links"
        leading={<CalendarDays />}
        title="Events"
        trailing={<Badge>4</Badge>}
      />
      <ListItem
        href="#Links"
        leading={<Heart />}
        title="Prayer requests"
        trailing={<ChevronRight className="size-4" />}
      />
      <ListItem
        href="#Links"
        leading={<Settings />}
        title="Settings"
        trailing={<ChevronRight className="size-4" />}
      />
    </List>
  );
}

/** Rows with onClick are buttons, and can be selected. */
export function Selectable() {
  const [campus, setCampus] = useState("Downtown");
  return (
    <List bordered divided className="max-w-sm">
      {["Downtown", "North", "Online"].map((name) => (
        <ListItem
          key={name}
          title={name}
          selected={campus === name}
          onClick={() => setCampus(name)}
        />
      ))}
    </List>
  );
}
