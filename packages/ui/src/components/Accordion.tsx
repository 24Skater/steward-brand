import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../utils";

const AccordionContext = React.createContext<string | undefined>(undefined);

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Opening one item closes the others */
  exclusive?: boolean;
  /** `separated` puts each item in its own card */
  variant?: "default" | "separated";
}

/**
 * Stacked sections that open and close. Built on native `<details>`, so
 * find-in-page works and it needs no JavaScript.
 *
 * @example
 * ```tsx
 * <Accordion exclusive>
 *   <AccordionItem title="When are services?">Sundays at 9 and 11.</AccordionItem>
 * </Accordion>
 * ```
 */
const Accordion = ({
  exclusive = false,
  variant = "default",
  className,
  ...props
}: AccordionProps) => {
  const name = React.useId();
  return (
    <AccordionContext.Provider value={exclusive ? name : undefined}>
      <div
        className={cn(
          "w-full text-foreground",
          variant === "separated"
            ? "space-y-3 [&>details]:rounded-md [&>details]:border [&>details]:border-border [&>details]:bg-surface [&>details]:px-4"
            : "divide-y divide-border border-y border-border",
          className
        )}
        {...props}
      />
    </AccordionContext.Provider>
  );
};
Accordion.displayName = "Accordion";

export interface AccordionItemProps extends Omit<
  React.DetailsHTMLAttributes<HTMLDetailsElement>,
  "title"
> {
  title: React.ReactNode;
  /** Start opened */
  defaultOpen?: boolean;
}

const AccordionItem = ({
  title,
  defaultOpen,
  className,
  children,
  ...props
}: AccordionItemProps) => {
  const name = React.useContext(AccordionContext);

  return (
    <details
      // React only writes `open` when this prop changes, so the user's own toggling is kept.
      open={defaultOpen}
      className={cn("group", className)}
      // React 18 types do not know `name` on <details>; browsers use it for exclusive groups.
      {...({ name } as object)}
      {...props}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4 text-sm font-medium hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform [details[open]>summary>&]:rotate-180"
        />
      </summary>
      <div className="pb-4 text-sm leading-6 text-muted-foreground">{children}</div>
    </details>
  );
};
AccordionItem.displayName = "AccordionItem";

export { Accordion, AccordionItem };
