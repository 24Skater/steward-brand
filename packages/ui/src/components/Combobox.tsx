import * as React from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { cn } from "../utils";
import { useActiveOption, useCloseOnEscape } from "../useActiveOption";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

// ── Combobox ──────────────────────────────────────────────────────────────────

const Combobox = ({
  options,
  value,
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyMessage = "No results found.",
  disabled = false,
  className,
  id,
}: ComboboxProps) => {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const listId = React.useId();

  const selected = options.find((o) => o.value === value);

  const search = query.trim().toLowerCase();
  const filtered = options.filter((o) => o.label.toLowerCase().includes(search));

  const close = () => {
    dismiss();
    triggerRef.current?.focus();
  };

  const handleSelect = (option: ComboboxOption) => {
    if (option.disabled) return;
    onChange?.(option.value === value ? "" : option.value);
    close();
  };

  const { active, clearActive, activeId, optionId, onKeyDown } = useActiveOption(
    filtered,
    handleSelect
  );
  const dismiss = React.useCallback(() => {
    setOpen(false);
    setQuery("");
    clearActive();
  }, [clearActive]);
  useCloseOnEscape(open, close);

  React.useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) dismiss();
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open, dismiss]);

  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full", className)}
      onBlur={(e) => {
        // Pressing a row moves focus to nothing, or to a dialog around this; stay open for both.
        const next = e.relatedTarget;
        if (next && !e.currentTarget.contains(next) && !next.contains(e.currentTarget)) dismiss();
      }}
    >
      {/* Trigger */}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? listId : undefined}
        disabled={disabled}
        onClick={() => (open ? close() : setOpen(true))}
        className={cn(
          "flex h-10 w-full items-center justify-between rounded-md border border-input",
          "bg-background px-3 py-2 text-sm text-foreground shadow-sm",
          "focus:outline-none focus:ring-2 focus:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50"
        )}
      >
        <span className={cn(!selected && "text-muted-foreground")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronsUpDown className="ml-2 size-4 shrink-0 text-muted-foreground" />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className={cn(
            "absolute z-50 mt-1 w-full overflow-hidden rounded-md border border-border",
            "bg-popover text-popover-foreground shadow-md"
          )}
        >
          {/* Search */}
          <div className="flex items-center border-b border-border px-3">
            <Search className="mr-2 size-4 shrink-0 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              role="searchbox"
              aria-label="Search options"
              placeholder={searchPlaceholder}
              value={query}
              aria-controls={listId}
              aria-activedescendant={activeId}
              onChange={(e) => {
                setQuery(e.target.value);
                clearActive();
              }}
              onKeyDown={(e) => {
                // Enter here picks an option. It must never submit the form around it.
                if (e.key === "Enter") e.preventDefault();
                onKeyDown(e);
              }}
              className="flex h-10 w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          {/* Options list */}
          {filtered.length === 0 && (
            <p role="status" className="px-3 py-3 text-sm text-muted-foreground">
              {emptyMessage}
            </p>
          )}
          <ul
            id={listId}
            role="listbox"
            aria-label={placeholder}
            className={cn("max-h-60 overflow-y-auto", filtered.length > 0 && "py-1")}
          >
            {filtered.map((option, index) => (
              <li
                key={option.value}
                id={optionId(index)}
                role="option"
                aria-selected={option.value === value}
                aria-disabled={option.disabled}
                onClick={() => handleSelect(option)}
                className={cn(
                  "flex cursor-pointer items-center gap-2 px-3 py-2 text-sm",
                  option.disabled ? "cursor-not-allowed opacity-50" : "hover:bg-surface-muted",
                  index === active && "bg-surface-muted"
                )}
              >
                <Check
                  className={cn(
                    "size-4 shrink-0",
                    option.value === value ? "opacity-100" : "opacity-0"
                  )}
                />
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
Combobox.displayName = "Combobox";

export { Combobox };
