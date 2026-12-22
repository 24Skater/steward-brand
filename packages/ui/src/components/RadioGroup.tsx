import * as React from "react";
import { cn } from "../utils";

interface RadioContextValue {
  name: string;
  value?: string;
  disabled?: boolean;
  variant: "default" | "card";
  onChange: (value: string) => void;
}

const RadioContext = React.createContext<RadioContextValue | null>(null);

export interface RadioGroupProps {
  /** Question the options answer, shown above them */
  label: React.ReactNode;
  /** Form field name. Generated when omitted. */
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  orientation?: "vertical" | "horizontal";
  /** `card` gives each option a bordered, fully clickable surface */
  variant?: "default" | "card";
  children: React.ReactNode;
  className?: string;
}

/**
 * Pick exactly one option. Uses native radio inputs, so arrow keys and form
 * submission work without extra code.
 *
 * @example
 * ```tsx
 * <RadioGroup label="Fund" defaultValue="general">
 *   <Radio value="general">General fund</Radio>
 *   <Radio value="missions">Missions</Radio>
 * </RadioGroup>
 * ```
 */
const RadioGroup = ({
  label,
  name,
  value,
  defaultValue,
  onValueChange,
  disabled,
  orientation = "vertical",
  variant = "default",
  children,
  className,
}: RadioGroupProps) => {
  const generatedName = React.useId();
  const [inner, setInner] = React.useState(defaultValue);

  return (
    <RadioContext.Provider
      value={{
        name: name ?? generatedName,
        value: value ?? inner,
        disabled,
        variant,
        onChange: (next) => {
          if (value === undefined) setInner(next);
          onValueChange?.(next);
        },
      }}
    >
      <fieldset className={className}>
        <legend className="mb-3 text-sm font-medium text-foreground">{label}</legend>
        <div
          className={cn(
            "flex gap-3",
            orientation === "vertical" ? "flex-col" : "flex-wrap",
            variant === "card" && orientation === "horizontal" && "[&>*]:flex-1"
          )}
        >
          {children}
        </div>
      </fieldset>
    </RadioContext.Provider>
  );
};
RadioGroup.displayName = "RadioGroup";

export interface RadioProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "name" | "checked" | "value"
> {
  value: string;
  /** Second line under the label */
  description?: React.ReactNode;
}

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ value, description, children, className, disabled, onChange, ...props }, ref) => {
    const group = React.useContext(RadioContext);
    if (!group) throw new Error("Radio must be used inside a RadioGroup");
    const isDisabled = disabled || group.disabled;

    return (
      <label
        className={cn(
          "flex cursor-pointer items-start gap-3 text-sm text-foreground",
          group.variant === "card" &&
            "rounded-md border border-border bg-surface p-4 transition-colors hover:bg-surface-muted has-[:checked]:border-primary has-[:checked]:bg-primary/10",
          isDisabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <input
          ref={ref}
          type="radio"
          name={group.name}
          value={value}
          checked={group.value === value}
          disabled={isDisabled}
          onChange={(event) => {
            onChange?.(event);
            group.onChange(value);
          }}
          className={cn(
            "mt-0.5 size-4 shrink-0 appearance-none rounded-full border border-muted bg-surface transition-[border-width]",
            "checked:border-[5px] checked:border-primary checked:bg-primary-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
          {...props}
        />
        <span>
          <span className="font-medium">{children}</span>
          {description && <span className="block text-muted-foreground">{description}</span>}
        </span>
      </label>
    );
  }
);
Radio.displayName = "Radio";

export { RadioGroup, Radio };
