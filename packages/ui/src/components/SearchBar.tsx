import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "../utils";
import { Spinner } from "./Spinner";

export interface SearchBarProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "size"
> {
  value: string;
  onValueChange: (value: string) => void;
  /** Runs on Enter with the current text */
  onSearch?: (value: string) => void;
  /** Swaps the search icon for a spinner */
  loading?: boolean;
  /** Keyboard hint shown while empty, such as "⌘K" */
  shortcut?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = { sm: "h-8 text-xs", md: "h-10 text-sm", lg: "h-12 text-base" };

/**
 * Search field with a clear button, loading state and shortcut hint
 *
 * @example
 * ```tsx
 * <SearchBar aria-label="Search members" value={query} onValueChange={setQuery} />
 * ```
 */
const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      value,
      onValueChange,
      onSearch,
      loading = false,
      shortcut,
      size = "md",
      placeholder = "Search…",
      className,
      onChange,
      onKeyDown,
      disabled,
      ...props
    },
    ref
  ) => (
    <div
      className={cn(
        "flex w-full items-center gap-2 rounded-md border border-border bg-surface px-3 text-foreground",
        "focus-within:ring-2 focus-within:ring-ring has-[:disabled]:opacity-50",
        sizeClasses[size],
        className
      )}
    >
      {loading ? (
        <Spinner size="sm" label="Searching…" className="shrink-0 text-muted-foreground" />
      ) : (
        <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      )}
      <input
        ref={ref}
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(event) => {
          onChange?.(event);
          onValueChange(event.target.value);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.key === "Enter" && !event.nativeEvent.isComposing) onSearch?.(value);
        }}
        className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      {value ? (
        <button
          type="button"
          aria-label="Clear search"
          disabled={disabled}
          onClick={(event) => {
            onValueChange("");
            // This button is about to disappear, so hand focus back to the field.
            event.currentTarget.parentElement?.querySelector("input")?.focus();
          }}
          className="rounded-sm p-1 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-4" />
        </button>
      ) : (
        shortcut && (
          <kbd className="rounded-sm border border-border bg-surface-muted px-1.5 font-mono text-[11px] text-muted-foreground">
            {shortcut}
          </kbd>
        )
      )}
    </div>
  )
);
SearchBar.displayName = "SearchBar";

export { SearchBar };
