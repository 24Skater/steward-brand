import { useId, useState } from "react";
import { CurrencyInput, FormField } from "@steward-apps/ui";

/** Type 1500 and leave the field. */
export function Basic() {
  const id = useId();
  const [amount, setAmount] = useState(50);
  return (
    <FormField label="Gift amount" htmlFor={id} className="w-full max-w-xs">
      <CurrencyInput id={id} value={amount} onChange={setAmount} />
    </FormField>
  );
}

/** Change the symbol and the number of decimals. */
export function OtherCurrencies() {
  const id = useId();
  const [pounds, setPounds] = useState(1250);
  return (
    <FormField label="Mission budget" htmlFor={id} className="w-full max-w-xs">
      <CurrencyInput id={id} symbol="£" decimals={0} value={pounds} onChange={setPounds} />
    </FormField>
  );
}
