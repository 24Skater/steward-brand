import { useId, useState } from "react";
import { FormField, Textarea } from "@steward-apps/ui";

export function Basic() {
  const id = useId();
  return (
    <FormField
      label="Prayer request"
      htmlFor={id}
      helpText="Only the prayer team will see this."
      className="w-full max-w-sm"
    >
      <Textarea id={id} rows={4} placeholder="How can we pray for you?" />
    </FormField>
  );
}

/** Count down before the limit gets in the way. */
export function WithLimit() {
  const id = useId();
  const limit = 160;
  const [text, setText] = useState("Potluck after the 11 am service this Sunday!");
  return (
    <FormField
      label="Text message"
      htmlFor={id}
      helpText={`${limit - text.length} characters left`}
      className="w-full max-w-sm"
    >
      <Textarea
        id={id}
        maxLength={limit}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </FormField>
  );
}

export function Error() {
  const id = useId();
  return (
    <FormField
      label="Reason for refund"
      htmlFor={id}
      error="Add a short reason for the finance team."
      className="w-full max-w-sm"
    >
      <Textarea id={id} error aria-invalid />
    </FormField>
  );
}
