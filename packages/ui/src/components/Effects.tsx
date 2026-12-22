import * as React from "react";
import { cn } from "../utils";

// ── Marquee ───────────────────────────────────────────────────────────────────

export interface MarqueeProps {
  children: React.ReactNode;
  /** Seconds for one full loop */
  duration?: number;
  className?: string;
}

/**
 * Row that drifts sideways forever. Pauses on hover and focus, and stands
 * still for people who prefer reduced motion.
 *
 * @example
 * ```tsx
 * <Marquee>{churches.map((name) => <span key={name}>{name}</span>)}</Marquee>
 * ```
 */
const Marquee = ({ children, duration = 40, className }: MarqueeProps) => (
  <div
    className={cn(
      "group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
      className
    )}
  >
    <div
      className="flex w-max animate-marquee motion-reduce:w-full group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]"
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
    >
      <div className="flex shrink-0 items-center gap-8 pr-8 motion-reduce:shrink motion-reduce:flex-wrap">
        {children}
      </div>
      <div
        aria-hidden="true"
        // Keeps links in the copy out of the tab order. React 18 and 19 disagree on the prop.
        ref={(node) => {
          if (node) node.inert = true;
        }}
        className="flex shrink-0 items-center gap-8 pr-8 motion-reduce:hidden"
      >
        {children}
      </div>
    </div>
  </div>
);
Marquee.displayName = "Marquee";

// ── NumberTicker ──────────────────────────────────────────────────────────────

export interface NumberTickerProps {
  value: number;
  /** Turns the number into display text */
  format?: (value: number) => string;
  /** Milliseconds the count takes */
  duration?: number;
  className?: string;
}

/**
 * Counts up to a number when it scrolls into view
 *
 * @example
 * ```tsx
 * <NumberTicker value={12480} />
 * ```
 */
const NumberTicker = ({
  value,
  format = (n) => Math.round(n).toLocaleString("en-US"),
  duration = 1200,
  className,
}: NumberTickerProps) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [shown, setShown] = React.useState(value);

  React.useEffect(() => {
    setShown(value);
    const element = ref.current;
    const canAnimate =
      element &&
      "IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canAnimate) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / duration));
        setShown(value * (1 - (1 - progress) ** 3));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span aria-hidden="true">{format(shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
};
NumberTicker.displayName = "NumberTicker";

// ── SpotlightCard ─────────────────────────────────────────────────────────────

/**
 * Card with a soft gold light that follows the pointer
 *
 * @example
 * ```tsx
 * <SpotlightCard className="p-6">Plan a Sunday</SpotlightCard>
 * ```
 */
const SpotlightCard = ({
  className,
  children,
  onPointerMove,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    onPointerMove={(event) => {
      onPointerMove?.(event);
      const box = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
      event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
    }}
    className={cn(
      "group relative overflow-hidden rounded-lg border border-border bg-surface text-foreground shadow-sm",
      className
    )}
    {...props}
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        background:
          "radial-gradient(240px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--st-primary) 28%, transparent), transparent)",
      }}
    />
    <div className="relative">{children}</div>
  </div>
);
SpotlightCard.displayName = "SpotlightCard";

export { Marquee, NumberTicker, SpotlightCard };
