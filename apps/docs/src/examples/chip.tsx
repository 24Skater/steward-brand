import { useState } from "react";
import { MapPin } from "lucide-react";
import { Avatar, AvatarFallback, Chip } from "@steward-apps/ui";

/** Click to turn a filter on or off. */
export function Filters() {
  const [on, setOn] = useState(["Youth"]);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {["Kids", "Youth", "Young adults", "Seniors"].map((name) => (
        <Chip
          key={name}
          selected={on.includes(name)}
          onClick={() => setOn(on.includes(name) ? on.filter((n) => n !== name) : [...on, name])}
        >
          {name}
        </Chip>
      ))}
    </div>
  );
}

export function Removable() {
  const [people, setPeople] = useState(["Sarah Chen", "Marcus Lee", "Ana Alvarez"]);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {people.map((name) => (
        <Chip
          key={name}
          className="[&>span]:pl-1"
          icon={
            <Avatar className="size-6 text-[10px]">
              <AvatarFallback>{name.charAt(0)}</AvatarFallback>
            </Avatar>
          }
          onRemove={() => setPeople(people.filter((p) => p !== name))}
        >
          {name}
        </Chip>
      ))}
      {people.length === 0 && <p className="text-sm text-muted-foreground">Nobody picked.</p>}
    </div>
  );
}

export function SizesAndStates() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Chip size="sm">Small</Chip>
      <Chip>Medium</Chip>
      <Chip icon={<MapPin />}>Downtown</Chip>
      <Chip disabled onClick={() => {}}>
        Disabled
      </Chip>
    </div>
  );
}
