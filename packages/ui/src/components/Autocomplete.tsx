import * as React from "react";
import { cn } from "../utils";
import { useActiveOption, useCloseOnEscape } from "../useActiveOption";
import { Input, type InputProps } from "./Input";

export interface AutocompleteOption {
  value: string;
  /** Second line, such as an email address */
  description?: string;
  disabled?: boolean;
}

export interface AutocompleteProps extends Omit<InputProps, "value" | "onSelect"> {
  options: AutocompleteOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** Runs when a suggestion is chosen, not on every keystroke */
  onSelect?: (option: AutocompleteOption) => void;
  /** Most suggestions to show at once */
  limit?: number;
  /** Turn off when `options` are already filtered by a server */
  filter?: boolean;
}

/**
 * Text input that suggests matches but accepts anything typed. Use Combobox
 * when the answer must come from the list.
 *
 * @example
 * ```tsx
 * <Autocomplete aria-label="City" options={cities} value={city} onValueChange={setCity} />
 * ```
 */
const Autocomplete = React.forwardRef<HTMLInputElement, AutocompleteProps>(
  (
    {
      options,
      value,
      onValueChange,
      onSelect,
      limit = 8,
      filter = true,
      onBlur,
      onFocus,
      onKeyDown,
      onChange,
      className,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const listId = React.useId();
    const query = value.trim().toLowerCase();
    const matches = (
      filter
        ? options.filter((o) => `${o.value} ${o.description ?? ""}`.toLowerCase().includes(query))
        : options
    ).slice(0, limit);
    const list = useActiveOption(matches, (option) => choose(option));

    const choose = (option: AutocompleteOption) => {
      if (option.disabled) return;
      onValueChange(option.value);
      onSelect?.(option);
      setOpen(false);
      list.clearActive();
    };

    const isOpen = open && matches.length > 0;
    useCloseOnEscape(isOpen, () => setOpen(false));

    return (
      <div className={cn("relative w-full", className)}>
        <Input
          ref={ref}
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={isOpen ? listId : undefined}
          aria-activedescendant={isOpen ? list.activeId : undefined}
          value={value}
          onChange={(event) => {
            onChange?.(event);
            onValueChange(event.target.value);
            setOpen(true);
            list.clearActive();
          }}
          onFocus={(event) => {
            onFocus?.(event);
            setOpen(true);
          }}
          onBlur={(event) => {
            onBlur?.(event);
            setOpen(false);
            list.clearActive();
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (isOpen) list.onKeyDown(event);
            else if (event.key === "ArrowDown") setOpen(true);
          }}
          {...props}
        />
        {isOpen && (
          <ul
            id={listId}
            role="listbox"
            aria-label="Suggestions"
            // Keep focus in the input, so blur does not close the list before the click lands.
            onMouseDown={(event) => event.preventDefault()}
            className="absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-border bg-popover py-1 text-popover-foreground shadow-lg"
          >
            {matches.map((option, index) => (
              <li
                key={option.value}
                id={list.optionId(index)}
                role="option"
                aria-selected={index === list.active}
                aria-disabled={option.disabled}
                onClick={() => choose(option)}
                className={cn(
                  "cursor-pointer px-3 py-2 text-sm hover:bg-surface-muted",
                  index === list.active && "bg-surface-muted",
                  option.disabled && "cursor-not-allowed opacity-50"
                )}
              >
                {option.value}
                {option.description && (
                  <span className="block text-xs text-muted-foreground">{option.description}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
Autocomplete.displayName = "Autocomplete";

export { Autocomplete };
