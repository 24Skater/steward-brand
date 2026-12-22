import { useId, useState } from "react";
import { Autocomplete, FormField } from "@steward-apps/ui";

export function Basic() {
  const id = useId();
  const [city, setCity] = useState("");
  return (
    <FormField label="City" htmlFor={id} className="w-full max-w-xs">
      <Autocomplete
        id={id}
        placeholder="Start typing…"
        options={["Dallas", "Denton", "Fort Worth", "Frisco", "Garland", "Plano"].map((value) => ({
          value,
        }))}
        value={city}
        onValueChange={setCity}
      />
    </FormField>
  );
}

/** A second line tells people with the same name apart. */
export function WithDescriptions() {
  const id = useId();
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<string>();
  return (
    <FormField
      label="Invite a volunteer"
      htmlFor={id}
      helpText={picked ? `Ready to invite ${picked}.` : "Search by name or email."}
      className="w-full max-w-xs"
    >
      <Autocomplete
        id={id}
        options={[
          { value: "Sarah Chen", description: "sarah.chen@example.org" },
          { value: "Sarah Okafor", description: "sokafor@example.org" },
          { value: "Marcus Lee", description: "Already invited", disabled: true },
        ]}
        value={name}
        onValueChange={setName}
        onSelect={(option) => setPicked(option.value)}
      />
    </FormField>
  );
}
