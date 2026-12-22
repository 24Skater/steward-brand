import { useId, useState } from "react";
import { Combobox, FormField } from "@steward-apps/ui";

/** Pick the chosen option again to clear it. */
export function Basic() {
  const id = useId();
  const [ministry, setMinistry] = useState("worship");
  return (
    <FormField label="Ministry" htmlFor={id} className="w-full max-w-xs">
      <Combobox
        id={id}
        value={ministry}
        onChange={setMinistry}
        placeholder="Choose a ministry"
        searchPlaceholder="Search ministries…"
        emptyMessage="No ministry by that name."
        options={[
          { value: "care", label: "Care team" },
          { value: "hospitality", label: "Hospitality" },
          { value: "kids", label: "Kids" },
          { value: "missions", label: "Missions" },
          { value: "prayer", label: "Prayer" },
          { value: "production", label: "Production" },
          { value: "worship", label: "Worship" },
          { value: "youth", label: "Youth" },
        ]}
      />
    </FormField>
  );
}

export function DisabledOptions() {
  const id = useId();
  const [room, setRoom] = useState("");
  return (
    <FormField label="Room" htmlFor={id} className="w-full max-w-xs">
      <Combobox
        id={id}
        value={room}
        onChange={setRoom}
        placeholder="Find a free room"
        options={[
          { value: "chapel", label: "Chapel" },
          { value: "gym", label: "Gym (booked)", disabled: true },
          { value: "library", label: "Library" },
        ]}
      />
    </FormField>
  );
}
