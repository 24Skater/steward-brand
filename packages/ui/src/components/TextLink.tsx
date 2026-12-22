import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../utils";

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** `subtle` keeps the text color and only underlines on hover */
  variant?: "default" | "subtle";
  /** Opens a new tab and says so */
  external?: boolean;
}

/**
 * Inline link
 *
 * @example
 * ```tsx
 * <TextLink href="/giving">See giving history</TextLink>
 * <TextLink href="https://example.org" external>Church website</TextLink>
 * ```
 */
const TextLink = React.forwardRef<HTMLAnchorElement, TextLinkProps>(
  ({ variant = "default", external = false, className, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(
        "rounded-sm underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "default"
          ? "text-link underline decoration-1 hover:decoration-2"
          : "text-foreground hover:underline",
        className
      )}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      {...props}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight aria-hidden="true" className="ml-0.5 inline size-3.5 align-[-0.1em]" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  )
);
TextLink.displayName = "TextLink";

export { TextLink };
