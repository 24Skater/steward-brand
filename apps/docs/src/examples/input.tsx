import { useId } from "react";
import { Mail, Phone } from "lucide-react";
import { FormField, Input, InputIcon } from "@steward-apps/ui";

export function Basic() {
  const id = useId();
  return (
    <FormField label="Full name" htmlFor={id} className="w-full max-w-xs">
      <Input id={id} placeholder="Sarah Chen" autoComplete="name" />
    </FormField>
  );
}

/** The type picks the phone keyboard and the browser's own checks. */
export function Types() {
  const id = useId();
  return (
    <div className="w-full max-w-xs space-y-4">
      <FormField label="Email" htmlFor={`${id}-email`}>
        <Input id={`${id}-email`} type="email" placeholder="sarah@example.org" />
      </FormField>
      <FormField label="Birthday" htmlFor={`${id}-date`}>
        <Input id={`${id}-date`} type="date" />
      </FormField>
      <FormField label="Service time" htmlFor={`${id}-time`}>
        <Input id={`${id}-time`} type="time" defaultValue="10:00" />
      </FormField>
      <FormField label="Children" htmlFor={`${id}-number`}>
        <Input id={`${id}-number`} type="number" min={0} defaultValue={2} />
      </FormField>
      <FormField label="Photo" htmlFor={`${id}-file`}>
        <Input id={`${id}-file`} type="file" accept="image/*" />
      </FormField>
    </div>
  );
}

export function WithIcon() {
  return (
    <div className="w-full max-w-xs space-y-3">
      <InputIcon icon={<Mail />} type="email" aria-label="Email" placeholder="Email" />
      <InputIcon icon={<Phone />} type="tel" aria-label="Phone" placeholder="Phone" />
    </div>
  );
}

/** Say how to fix it, next to the field. */
export function Error() {
  const id = useId();
  return (
    <FormField
      label="Email"
      htmlFor={id}
      error="Add the part after the @, such as example.org."
      className="w-full max-w-xs"
    >
      <Input id={id} type="email" defaultValue="sarah@" error aria-invalid />
    </FormField>
  );
}

export function DisabledAndReadOnly() {
  const id = useId();
  return (
    <div className="w-full max-w-xs space-y-4">
      <FormField label="Member number" htmlFor={`${id}-a`} helpText="Set by the office.">
        <Input id={`${id}-a`} defaultValue="10482" disabled />
      </FormField>
      <FormField label="Joined" htmlFor={`${id}-b`}>
        <Input id={`${id}-b`} defaultValue="March 2019" readOnly />
      </FormField>
    </div>
  );
}
