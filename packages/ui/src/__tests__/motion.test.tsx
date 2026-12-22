import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Carousel, Marquee, NumberTicker, SpotlightCard } from "..";

/** jsdom has no matchMedia: say whether this person asked for less motion. */
const setReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches }))
  );

beforeEach(() => {
  setReducedMotion(false);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Carousel", () => {
  const scrollTo = vi.fn();
  const WIDTH = 300;

  beforeEach(() => {
    scrollTo.mockClear();
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(WIDTH);
    HTMLElement.prototype.scrollTo = scrollTo;
  });

  const setup = () =>
    render(
      <Carousel aria-label="Announcements" className="my-class">
        <p>Potluck</p>
        <p>Camp</p>
        <p>Choir</p>
      </Carousel>
    );
  const track = () => screen.getByRole("group", { name: "Slides" });
  const previous = () => screen.getByRole("button", { name: "Previous slide" });
  const next = () => screen.getByRole("button", { name: "Next slide" });

  /** What the browser does after scrollTo or a swipe. */
  const scrollBy = (left: number) => {
    Object.defineProperty(track(), "scrollLeft", { value: left, configurable: true });
    fireEvent.scroll(track());
  };

  it("names itself and each slide", () => {
    setup();
    const carousel = screen.getByRole("region", { name: "Announcements" });
    expect(carousel).toHaveAttribute("aria-roledescription", "carousel");
    expect(carousel).toHaveClass("my-class");
    expect(within(track()).getAllByRole("group")).toHaveLength(3);
    expect(screen.getByRole("group", { name: "2 of 3" })).toHaveTextContent("Camp");
  });

  it("moves one slide at a time and stops at the ends", async () => {
    setup();
    expect(previous()).toBeDisabled();
    await userEvent.click(next());
    expect(scrollTo).toHaveBeenLastCalledWith({ left: WIDTH, behavior: "smooth" });

    scrollBy(WIDTH);
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    expect(previous()).toBeEnabled();
    await userEvent.click(next());
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 2 * WIDTH, behavior: "smooth" });

    scrollBy(2 * WIDTH);
    expect(next()).toBeDisabled();
    await userEvent.click(previous());
    expect(scrollTo).toHaveBeenLastCalledWith({ left: WIDTH, behavior: "smooth" });
  });

  it("follows a swipe, and says so", () => {
    setup();
    scrollBy(WIDTH * 0.4);
    expect(screen.getByText("1 / 3")).toHaveAttribute("aria-live", "polite");
    scrollBy(WIDTH * 0.6);
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
  });

  it("scrolls the other way in a right-to-left page", async () => {
    setup();
    track().style.direction = "rtl";
    await userEvent.click(next());
    expect(scrollTo).toHaveBeenLastCalledWith({ left: -WIDTH, behavior: "smooth" });
    scrollBy(-WIDTH);
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
  });

  it("jumps without a slide for people who ask for less motion", async () => {
    setReducedMotion(true);
    setup();
    await userEvent.click(next());
    expect(scrollTo).toHaveBeenLastCalledWith({ left: WIDTH, behavior: "auto" });
  });

  it("ignores scrolling while it is hidden and has no width", () => {
    setup();
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(0);
    scrollBy(WIDTH);
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
  });

  it("draws nothing without slides, and cannot move with one", () => {
    const { container, rerender } = render(<Carousel aria-label="Empty">{null}</Carousel>);
    expect(container).toBeEmptyDOMElement();
    rerender(
      <Carousel aria-label="One">
        <p>Potluck</p>
      </Carousel>
    );
    expect(previous()).toBeDisabled();
    expect(next()).toBeDisabled();
  });
});

describe("NumberTicker", () => {
  let seen: IntersectionObserverCallback;
  let frames: FrameRequestCallback[];
  const disconnect = vi.fn();
  const observe = vi.fn();

  beforeEach(() => {
    frames = [];
    disconnect.mockClear();
    observe.mockClear();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback) {
          seen = callback;
        }
        observe = observe;
        disconnect = disconnect;
      }
    );
    vi.stubGlobal("requestAnimationFrame", (frame: FrameRequestCallback) => frames.push(frame));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    vi.spyOn(performance, "now").mockReturnValue(0);
  });

  const scrollIntoView = (isIntersecting = true) =>
    act(() => seen([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver));
  const frameAt = (ms: number) => act(() => frames.pop()?.(ms));
  const drawn = (container: HTMLElement) => container.querySelector("[aria-hidden]")!.textContent;

  it("counts up once it is on screen, fast at first", () => {
    const { container } = render(<NumberTicker value={1000} duration={1000} />);
    expect(drawn(container)).toBe("1,000");
    scrollIntoView(false);
    expect(frames).toHaveLength(0);

    scrollIntoView();
    expect(disconnect).toHaveBeenCalledTimes(1);
    frameAt(0);
    expect(drawn(container)).toBe("0");
    frameAt(500);
    expect(drawn(container)).toBe("875");
    frameAt(1000);
    expect(drawn(container)).toBe("1,000");
    expect(frames).toHaveLength(0);
  });

  it("only ever reads out the final number", () => {
    const { container } = render(<NumberTicker value={1000} duration={1000} />);
    scrollIntoView();
    frameAt(100);
    expect(container.querySelector(".sr-only")).toHaveTextContent("1,000");
  });

  it("never shows less than zero when a frame is early, or more than the value when late", () => {
    const { container } = render(<NumberTicker value={10} duration={100} />);
    scrollIntoView();
    frameAt(-20);
    expect(drawn(container)).toBe("0");
    frameAt(5000);
    expect(drawn(container)).toBe("10");
  });

  it("formats every number it passes", () => {
    const { container } = render(
      <NumberTicker value={10} duration={100} format={(n) => `$${n.toFixed(2)}`} />
    );
    scrollIntoView();
    frameAt(50);
    expect(drawn(container)).toBe("$8.75");
  });

  it("shows a new value, and counts to that one", () => {
    const { container, rerender } = render(<NumberTicker value={10} duration={100} />);
    scrollIntoView();
    frameAt(50);
    rerender(<NumberTicker value={99} duration={100} />);
    expect(drawn(container)).toBe("99");
    expect(cancelAnimationFrame).toHaveBeenCalled();
    expect(observe).toHaveBeenCalledTimes(2);
  });

  it("stops when it is removed", () => {
    const { unmount } = render(<NumberTicker value={10} />);
    scrollIntoView();
    unmount();
    expect(cancelAnimationFrame).toHaveBeenCalled();
  });

  it("simply shows the number to people who ask for less motion", () => {
    setReducedMotion(true);
    const { container } = render(<NumberTicker value={10} className="my-class" />);
    expect(observe).not.toHaveBeenCalled();
    expect(drawn(container)).toBe("10");
    expect(container.firstElementChild).toHaveClass("my-class");
  });
});

describe("Marquee", () => {
  it("repeats its children, but only once for a keyboard or screen reader", () => {
    render(
      <Marquee duration={12} className="my-class">
        <a href="/partners">Partners</a>
      </Marquee>
    );
    expect(screen.getAllByText("Partners")).toHaveLength(2);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    const copy = screen.getAllByText("Partners")[1]!.parentElement!;
    expect(copy.inert).toBe(true);
    expect(copy).toHaveClass("motion-reduce:hidden");
    const strip = copy.parentElement!;
    expect(strip.style.getPropertyValue("--marquee-duration")).toBe("12s");
    expect(strip.parentElement).toHaveClass("my-class");
  });

  it("can be paused by hovering or by moving into it", () => {
    const { container } = render(<Marquee>Partners</Marquee>);
    expect(container.querySelector(".animate-marquee")).toHaveClass(
      "group-hover:[animation-play-state:paused]",
      "group-focus-within:[animation-play-state:paused]"
    );
  });
});

describe("SpotlightCard", () => {
  it("lights up where the pointer is, and still tells its owner", () => {
    const onPointerMove = vi.fn();
    render(
      <SpotlightCard data-testid="card" className="my-class" onPointerMove={onPointerMove}>
        Serve with us
      </SpotlightCard>
    );
    const card = screen.getByTestId("card");
    card.getBoundingClientRect = () => ({ left: 100, top: 40 }) as DOMRect;
    fireEvent(card, new MouseEvent("pointermove", { bubbles: true, clientX: 130, clientY: 90 }));
    expect(card.style.getPropertyValue("--x")).toBe("30px");
    expect(card.style.getPropertyValue("--y")).toBe("50px");
    expect(onPointerMove).toHaveBeenCalledTimes(1);
    expect(card).toHaveClass("my-class");
  });

  it("keeps its light out of the way of clicks and screen readers", () => {
    const { container } = render(<SpotlightCard>Serve</SpotlightCard>);
    const light = container.querySelector("[aria-hidden]");
    expect(light).toHaveClass("pointer-events-none");
  });
});
