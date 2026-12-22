import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Box, Container, Grid, Pattern, Stack, type PatternName } from "..";

describe("Box", () => {
  it("adds nothing until asked", () => {
    render(<Box>One</Box>);
    expect(screen.getByText("One").className).toBe("");
  });

  it("takes a surface, padding, border and corners", () => {
    render(
      <Box surface="brand" padding={6} bordered radius="lg" className="my-class" id="box">
        One
      </Box>
    );
    expect(screen.getByText("One")).toHaveClass(
      "bg-accent",
      "text-accent-foreground",
      "p-6",
      "border",
      "rounded-lg",
      "my-class"
    );
    expect(screen.getByText("One")).toHaveAttribute("id", "box");
  });
});

describe("Container", () => {
  it.each([
    ["sm", "max-w-2xl"],
    ["md", "max-w-4xl"],
    ["lg", "max-w-6xl"],
    ["xl", "max-w-7xl"],
    ["full", "max-w-none"],
  ] as const)("is as wide as %s", (size, expected) => {
    render(<Container size={size}>Page</Container>);
    expect(screen.getByText("Page")).toHaveClass(expected, "mx-auto");
  });

  it("is lg unless told otherwise", () => {
    render(<Container className="my-class">Page</Container>);
    expect(screen.getByText("Page")).toHaveClass("max-w-6xl", "my-class");
  });
});

describe("Stack", () => {
  it("stacks downwards with a gap", () => {
    render(<Stack>Items</Stack>);
    expect(screen.getByText("Items")).toHaveClass("flex", "flex-col", "gap-4", "items-stretch");
    expect(screen.getByText("Items")).not.toHaveClass("flex-wrap");
  });

  it("can run across, wrap and spread out", () => {
    render(
      <Stack direction="row" gap={2} align="center" justify="between" wrap className="my-class">
        Items
      </Stack>
    );
    expect(screen.getByText("Items")).toHaveClass(
      "flex-row",
      "gap-2",
      "items-center",
      "justify-between",
      "flex-wrap",
      "my-class"
    );
  });

  it("can have no gap at all", () => {
    render(<Stack gap={0}>Items</Stack>);
    expect(screen.getByText("Items")).toHaveClass("gap-0");
  });
});

describe("Grid", () => {
  const columnsOf = (text: string) => screen.getByText(text).style.gridTemplateColumns;

  it("splits into equal columns that may shrink", () => {
    render(
      <Grid columns={3} gap={8} className="my-class">
        Items
      </Grid>
    );
    expect(columnsOf("Items")).toBe("repeat(3, minmax(0, 1fr))");
    expect(screen.getByText("Items")).toHaveClass("gap-8", "my-class");
  });

  it("fits as many as there is room for, without spilling on a phone", () => {
    render(<Grid minItemWidth="16rem">Items</Grid>);
    expect(columnsOf("Items")).toBe("repeat(auto-fit, minmax(min(16rem, 100%), 1fr))");
  });

  it("lets a style of the caller win", () => {
    render(<Grid style={{ gridTemplateColumns: "1fr 2fr", color: "red" }}>Items</Grid>);
    expect(columnsOf("Items")).toBe("1fr 2fr");
    expect(screen.getByText("Items").style.color).toBe("red");
  });
});

describe("Pattern", () => {
  const names: PatternName[] = ["mark", "arches", "quatrefoil", "grid", "dots", "weave"];

  it.each(names)("%s fills its box with its own tile", (name) => {
    const { container } = render(<Pattern name={name} />);
    const tile = container.querySelector("pattern")!;
    expect(container.querySelector("svg > rect")).toHaveAttribute("fill", `url(#${tile.id})`);
    expect(tile.children.length).toBeGreaterThan(0);
    expect(Number(tile.getAttribute("width"))).toBeGreaterThan(0);
    expect(Number(tile.getAttribute("height"))).toBeGreaterThan(0);
  });

  it("does not mix up two patterns on one page", () => {
    const { container } = render(
      <>
        <Pattern name="dots" />
        <Pattern name="dots" scale={2} />
      </>
    );
    const [first, second] = container.querySelectorAll("pattern");
    expect(first!.id).not.toBe(second!.id);
    expect(first).toHaveAttribute("patternTransform", "scale(1)");
    expect(second).toHaveAttribute("patternTransform", "scale(2)");
  });

  it("is only decoration, and can fade out to a side", () => {
    const { container } = render(<Pattern name="grid" fade="bottom" className="my-class" />);
    const svg = container.firstElementChild!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("pointer-events-none", "my-class");
    expect(svg.getAttribute("class")).toContain("to_bottom");
  });
});
