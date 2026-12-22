import { useId, useState } from "react";
import {
  Button,
  Checkbox,
  FormField,
  FormFieldRow,
  Input,
  Label,
  Radio,
  RadioGroup,
  Textarea,
  TextLink,
} from "@steward-apps/ui";

/** Try sending it empty. Errors show at each field and focus moves to the first one. */
export function ConnectCard() {
  const id = useId();
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = {
      name: data.get("name") ? undefined : "Tell us what to call you.",
      email: String(data.get("email")).includes("@")
        ? undefined
        : "Add an email address so we can write back.",
    };
    setErrors(next);
    setSent(!next.name && !next.email);
    const firstError = next.name ? "name" : next.email ? "email" : undefined;
    if (firstError) document.getElementById(`${id}-${firstError}`)?.focus();
  };

  return (
    <form noValidate onSubmit={submit} className="w-full max-w-sm space-y-5">
      <FormField label="Name" htmlFor={`${id}-name`} error={errors.name} required>
        <Input id={`${id}-name`} name="name" autoComplete="name" error={!!errors.name} />
      </FormField>
      <FormField
        label="Email"
        htmlFor={`${id}-email`}
        error={errors.email}
        helpText="We write once, and never share it."
        required
      >
        <Input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          error={!!errors.email}
        />
      </FormField>
      <RadioGroup label="Is this your first visit?" orientation="horizontal" defaultValue="yes">
        <Radio value="yes">Yes</Radio>
        <Radio value="no">No</Radio>
      </RadioGroup>
      <FormField label="Anything we can pray for?" htmlFor={`${id}-prayer`}>
        <Textarea id={`${id}-prayer`} name="prayer" />
      </FormField>
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-news`} />
        <Label htmlFor={`${id}-news`}>Send me the weekly newsletter</Label>
      </div>
      <Button type="submit" className="w-full">
        Send
      </Button>
      <p role="status" className="text-sm">
        {sent && "Thanks! Someone will be in touch this week."}
      </p>
    </form>
  );
}

/** FormFieldRow puts a link or note at the end of the label. */
export function LabelWithLink() {
  const id = useId();
  return (
    <FormFieldRow
      label="Password"
      htmlFor={id}
      aside={
        <TextLink href="#LabelWithLink" className="text-sm">
          Forgot it?
        </TextLink>
      }
      className="w-full max-w-xs"
    >
      <Input id={id} type="password" autoComplete="current-password" />
    </FormFieldRow>
  );
}
