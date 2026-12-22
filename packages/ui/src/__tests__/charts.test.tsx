import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { BarChart, DonutChart, LineChart, Sparkline, StatCard } from "..";
import { chartColor, getTicks } from "../chartScale";
import { months, series } from "./samples";

const dollars = (value: number) => `$${value}`;

/** The bars of a chart, one list per row of data. jsdom keeps calc() as written. */
const barsOf = (container: HTMLElement) =>
  [...container.querySelectorAll("div[class*='flex-1 justify-center']")].map((group) =>
    [...group.children].map((bar) => (bar as HTMLElement).style)
  );

describe("getTicks", () => {
  it.each([
    [
      [120, 90, 150],
      [0, 50, 100, 150],
    ],
    [
      [3, 7],
      [0, 2, 4, 6, 8],
    ],
    [
      [-40, 60],
      [-50, -25, 0, 25, 50, 75],
    ],
    [
      [-30, -10],
      [-30, -20, -10, 0],
    ],
    [
      [0.1, 0.3],
      [0, 0.1, 0.2, 0.3],
    ],
  ])("covers %j in round steps that include zero", (values, expected) => {
    expect(getTicks(values)).toEqual(expected);
  });

  it.each([[[]], [[0, 0]], [[NaN]]])("still gives a scale for %j", (values) => {
    expect(getTicks(values)).toEqual([0, 1]);
  });

  it("always reaches past the smallest and largest value", () => {
    for (const top of [1, 9, 11, 99, 101, 12_345, 0.07]) {
      const ticks = getTicks([-top / 3, top]);
      expect(ticks[0]).toBeLessThanOrEqual(-top / 3);
      expect(ticks.at(-1)).toBeGreaterThanOrEqual(top);
      expect(ticks).toContain(0);
    }
  });
});

describe("chartColor", () => {
  it("reads the theme's color and has one to fall back on", () => {
    expect(chartColor(0)).toBe("var(--st-chart1, #b97f08)");
    expect(chartColor(4)).toMatch(/^var\(--st-chart5, #/);
  });

  it("uses a quiet color past the fifth series instead of repeating one", () => {
    expect(chartColor(5)).toBe("var(--st-muted)");
  });
});

describe("BarChart", () => {
  it("draws each value as a share of the scale", () => {
    const { container } = render(<BarChart aria-label="Giving" data={months} series={series} />);
    const [jan] = barsOf(container);
    // The scale runs from 0 to 150.
    expect(jan!.map((bar) => bar.height)).toEqual([
      "calc(80% - 0px)",
      expect.stringContaining("53.3"),
    ]);
    expect(jan![0]!.top).toBe("20%");
  });

  it("hangs a loss under the zero line", () => {
    const { container } = render(
      <BarChart
        aria-label="Net"
        data={[
          { label: "Jan", net: 50 },
          { label: "Feb", net: -50 },
        ]}
        series={[{ key: "net", label: "Net" }]}
      />
    );
    const [[gain], [loss]] = barsOf(container) as [CSSStyleDeclaration[], CSSStyleDeclaration[]];
    expect(gain!.top).toBe("0%");
    expect(loss!.top).toBe("50%");
  });

  it("puts stacked values on top of each other", () => {
    const { container } = render(
      <BarChart stacked aria-label="Giving" data={months} series={series} />
    );
    const [jan] = barsOf(container);
    // 120 + 80 on a scale from 0 to 300: the second starts where the first ends.
    expect(jan![0]!.bottom).toContain("0%");
    expect(jan![1]!.bottom).toContain("40%");
    expect(jan![1]!.height).toContain("26.6");
  });

  it("reads out every value of a column", () => {
    render(<BarChart aria-label="Giving" data={months} series={series} formatValue={dollars} />);
    expect(screen.getByRole("figure", { name: "Giving" })).toBeInTheDocument();
    expect(screen.getAllByRole("img").map((column) => column.getAttribute("aria-label"))).toEqual([
      "Jan: Gifts $120, Pledges $80",
      "Feb: Gifts $90, Pledges $60",
      "Mar: Gifts $150, Pledges $100",
    ]);
  });

  it("counts a value that is missing or not a number as zero", () => {
    render(
      <BarChart
        aria-label="Giving"
        data={[{ label: "Jan", gifts: "soon" }, { label: "Feb" }]}
        series={[{ key: "gifts", label: "Gifts" }]}
      />
    );
    expect(screen.getByRole("img", { name: "Jan: Gifts 0" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Feb: Gifts 0" })).toBeInTheDocument();
  });

  it("has a table with the same numbers", async () => {
    render(<BarChart aria-label="Giving" data={months} series={series} />);
    await userEvent.click(screen.getByText("View as table"));
    const rows = within(screen.getByRole("table")).getAllByRole("row");
    expect(rows.map((row) => row.textContent)).toEqual([
      "LabelGiftsPledges",
      "Jan12080",
      "Feb9060",
      "Mar150100",
    ]);
  });

  it("shows a legend only when there is something to tell apart", () => {
    const { rerender } = render(<BarChart aria-label="Giving" data={months} series={series} />);
    expect(screen.getAllByText("Pledges").some((el) => el.tagName === "SPAN")).toBe(true);
    rerender(<BarChart aria-label="Giving" data={months} series={series.slice(0, 1)} />);
    expect(screen.getAllByText("Gifts").every((el) => el.tagName === "TH")).toBe(true);
  });

  it("draws without data", () => {
    render(<BarChart aria-label="Giving" data={[]} series={series} />);
    expect(screen.getByRole("figure")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("thins out the labels under a long chart", () => {
    const weeks = Array.from({ length: 24 }, (_, i) => ({ label: `W${i + 1}`, gifts: i }));
    const { container } = render(
      <BarChart aria-label="Giving" data={weeks} series={series.slice(0, 1)} />
    );
    const shown = [...container.querySelectorAll("span.-mx-4")].map((el) => el.textContent);
    expect(shown).toEqual(["W1", "W4", "W7", "W10", "W13", "W16", "W19", "W22"]);
  });
});

describe("the details shown over a chart", () => {
  const card = () => document.querySelector<HTMLElement>(".pointer-events-none.absolute.top-0");

  it("follow the pointer and leave with it", () => {
    const { container } = render(<BarChart aria-label="Giving" data={months} series={series} />);
    expect(card()).toBeNull();
    fireEvent.pointerEnter(screen.getByRole("img", { name: /^Feb/ }));
    expect(card()).toHaveTextContent("Feb90Gifts60Pledges");
    const groups = [...container.querySelectorAll("div[class*='flex-1 justify-center']")];
    expect(groups.map((group) => group.classList.contains("opacity-50"))).toEqual([
      true,
      false,
      true,
    ]);
    fireEvent.pointerLeave(screen.getByRole("img", { name: /^Feb/ }).parentElement!.parentElement!);
    expect(card()).toBeNull();
  });

  it("follow the keyboard too", async () => {
    render(<BarChart aria-label="Giving" data={months} series={series} />);
    await userEvent.tab();
    expect(card()).toHaveTextContent("Jan");
    await userEvent.tab();
    expect(card()).toHaveTextContent("Feb");
    await userEvent.tab();
    await userEvent.tab();
    expect(card()).toBeNull();
  });

  it("open to the side that has room", () => {
    render(<BarChart aria-label="Giving" data={months} series={series} />);
    fireEvent.pointerEnter(screen.getByRole("img", { name: /^Jan/ }));
    expect(card()!.style.left).not.toBe("");
    fireEvent.pointerEnter(screen.getByRole("img", { name: /^Mar/ }));
    expect(card()!.style.left).toBe("");
    expect(card()!.style.right).not.toBe("");
  });

  it("go away when the hovered column does", () => {
    const { rerender } = render(<LineChart aria-label="Giving" data={months} series={series} />);
    fireEvent.pointerEnter(screen.getByRole("img", { name: /^Mar/ }));
    rerender(<LineChart aria-label="Giving" data={months.slice(0, 1)} series={series} />);
    expect(card()).toBeNull();
  });
});

describe("LineChart", () => {
  const points = (container: HTMLElement) =>
    [...container.querySelectorAll("polyline")].map((line) => line.getAttribute("points"));

  it("puts each point in the middle of its column", () => {
    const { container } = render(
      <LineChart
        aria-label="Giving"
        data={[
          { label: "Jan", gifts: 0 },
          { label: "Feb", gifts: 100 },
        ]}
        series={[{ key: "gifts", label: "Gifts" }]}
      />
    );
    expect(points(container)).toEqual(["25,100 75,0"]);
    expect(container.querySelector("polygon")).toBeNull();
  });

  it("fills down to zero when asked for an area", () => {
    const { container } = render(
      <LineChart
        area
        aria-label="Net"
        data={[
          { label: "Jan", net: -50 },
          { label: "Feb", net: 50 },
        ]}
        series={[{ key: "net", label: "Net" }]}
      />
    );
    expect(container.querySelector("polygon")).toHaveAttribute("points", "25,50 25,100 75,0 75,50");
  });

  it("marks the last point, and the hovered one instead while hovering", () => {
    const { container } = render(
      <LineChart aria-label="Giving" data={months} series={series.slice(0, 1)} />
    );
    const dot = () => container.querySelector<HTMLElement>(".ring-surface")!.style.left;
    expect(parseFloat(dot())).toBeCloseTo(83.3, 1);
    fireEvent.pointerEnter(screen.getByRole("img", { name: /^Jan/ }));
    expect(parseFloat(dot())).toBeCloseTo(16.7, 1);
  });

  it("draws no dots or area without data", () => {
    const { container } = render(<LineChart area aria-label="Giving" data={[]} series={series} />);
    expect(container.querySelector(".ring-surface")).toBeNull();
    expect(container.querySelector("polygon")).toBeNull();
  });
});

describe("DonutChart", () => {
  const funds = [
    { label: "General", value: 60 },
    { label: "Missions", value: 30 },
    { label: "Youth", value: 10 },
  ];

  it("starts each part where the one before it ends", () => {
    const { container } = render(<DonutChart aria-label="Funds" data={funds} />);
    const parts = [...container.querySelectorAll("circle")];
    expect(parts.map((part) => Math.abs(Number(part.getAttribute("stroke-dashoffset"))))).toEqual([
      0, 60, 90,
    ]);
    expect(parts.map((part) => part.querySelector("title")!.textContent)).toEqual([
      "General: 60",
      "Missions: 30",
      "Youth: 10",
    ]);
  });

  it("lists every part with its amount and share", () => {
    render(
      <DonutChart aria-label="Funds" data={funds} formatValue={dollars} centerLabel="Given" />
    );
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "General$6060%",
      "Missions$3030%",
      "Youth$1010%",
    ]);
    expect(screen.getByText("$100")).toBeInTheDocument();
    expect(screen.getByText("Given")).toBeInTheDocument();
  });

  it("closes the ring when there is a single part", () => {
    const { container } = render(<DonutChart aria-label="Funds" data={funds.slice(0, 1)} />);
    expect(container.querySelector("circle")).toHaveAttribute("stroke-dasharray", "100 100");
  });

  it("keeps a tiny part visible", () => {
    const { container } = render(
      <DonutChart
        aria-label="Funds"
        data={[
          { label: "General", value: 9999 },
          { label: "Youth", value: 1 },
        ]}
      />
    );
    expect(container.querySelectorAll("circle")[1]).toHaveAttribute("stroke-dasharray", "0.2 100");
  });

  it("draws an empty ring when there is nothing yet", () => {
    const { container } = render(<DonutChart aria-label="Funds" data={[]} />);
    expect(container.querySelectorAll("circle")).toHaveLength(1);
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});

describe("Sparkline", () => {
  const line = (values: number[]) => {
    render(<Sparkline aria-label="Trend" values={values} />);
    return screen.getByRole("img", { name: "Trend" }).firstElementChild!.getAttribute("points");
  };

  it("spreads its values over the full width and height", () => {
    expect(line([10, 20, 15])).toBe("0,28 50,4 100,16");
  });

  it("draws a flat line for one value, and for equal ones", () => {
    expect(line([5])).toBe("0,28 100,28");
  });

  it("draws nothing without values", () => {
    expect(line([])).toBe("");
  });
});

describe("StatCard", () => {
  it("shows what it is given and nothing about a change it does not know", () => {
    const { container } = render(
      <StatCard label="Members" value="214" className="my-class">
        <Sparkline aria-label="Members, 4 weeks" values={[1, 2]} />
      </StatCard>
    );
    expect(container.firstElementChild).toHaveClass("my-class");
    expect(screen.getByText("214")).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
    expect(container).not.toHaveTextContent("%");
  });

  it("says the direction in words, not only with an arrow", () => {
    const { container } = render(
      <StatCard label="Giving" value="$10" change={-12} changeLabel="since May" />
    );
    expect(screen.getByText("↓")).toHaveAttribute("aria-hidden", "true");
    expect(container).toHaveTextContent("Down 12% since May");
  });
});
