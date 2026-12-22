import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../utils";

export interface CarouselProps {
  /** Names the carousel for screen readers */
  "aria-label": string;
  /** One slide per child */
  children: React.ReactNode;
  className?: string;
}

const arrowClasses =
  "flex size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 [&_svg]:size-4";

/**
 * Slides through one item at a time. Uses native scroll snapping, so touch and
 * trackpad swipes work. It never advances by itself.
 *
 * @example
 * ```tsx
 * <Carousel aria-label="Announcements">
 *   <Card>Potluck</Card>
 *   <Card>Baptism Sunday</Card>
 * </Carousel>
 * ```
 */
const Carousel = ({ children, className, "aria-label": ariaLabel }: CarouselProps) => {
  const slides = React.Children.toArray(children);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [index, setIndex] = React.useState(0);

  const goTo = (next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: next * track.clientWidth * (getComputedStyle(track).direction === "rtl" ? -1 : 1),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  if (slides.length === 0) return null;

  return (
    <section aria-roledescription="carousel" aria-label={ariaLabel} className={className}>
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Slides"
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          if (clientWidth) setIndex(Math.round(Math.abs(scrollLeft) / clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-lg [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="w-full shrink-0 snap-center"
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span aria-live="polite" className="text-sm tabular-nums text-muted-foreground">
          {index + 1} / {slides.length}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
            className={arrowClasses}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            disabled={index >= slides.length - 1}
            onClick={() => goTo(index + 1)}
            className={arrowClasses}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};
Carousel.displayName = "Carousel";

export { Carousel };
