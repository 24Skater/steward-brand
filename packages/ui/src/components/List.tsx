import * as React from "react";
import { cn } from "../utils";

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Lines between rows */
  divided?: boolean;
  /** Border and surface around the list */
  bordered?: boolean;
}

/**
 * Vertical list of rows
 *
 * @example
 * ```tsx
 * <List divided>
 *   <ListItem title="Sarah Chen" description="Kids ministry" leading={<Avatar>…</Avatar>} />
 * </List>
 * ```
 */
const List = ({ divided = false, bordered = false, className, ...props }: ListProps) => (
  <ul
    className={cn(
      "w-full text-foreground",
      divided && "divide-y divide-border",
      bordered && "overflow-hidden rounded-lg border border-border bg-surface",
      className
    )}
    {...props}
  />
);
List.displayName = "List";

export interface ListItemProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Avatar or icon before the text */
  leading?: React.ReactNode;
  /** Badge, time or button after the text */
  trailing?: React.ReactNode;
  /** Makes the row a link */
  href?: string;
  /** Makes the row a button, or runs when a row with `href` is followed */
  onClick?: () => void;
  /** Pass true or false when rows can be picked. Leave out for plain actions. */
  selected?: boolean;
  className?: string;
}

const ListItem = ({
  title,
  description,
  leading,
  trailing,
  href,
  onClick,
  selected,
  className,
}: ListItemProps) => {
  const row = cn(
    "flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left",
    (href || onClick) &&
      "transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
  );
  const content = (
    <>
      {leading && <span className="shrink-0 text-muted-foreground [&>svg]:size-5">{leading}</span>}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        {description && (
          <span className="block truncate text-sm text-muted-foreground">{description}</span>
        )}
      </span>
    </>
  );

  return (
    <li className={cn("flex items-center", selected && "bg-primary/10", className)}>
      {href ? (
        <a href={href} onClick={onClick} aria-current={selected || undefined} className={row}>
          {content}
        </a>
      ) : onClick ? (
        <button type="button" aria-pressed={selected} onClick={onClick} className={row}>
          {content}
        </button>
      ) : (
        <div className={row}>{content}</div>
      )}
      {trailing && <span className="shrink-0 pr-4 text-sm text-muted-foreground">{trailing}</span>}
    </li>
  );
};
ListItem.displayName = "ListItem";

export { List, ListItem };
