import type { FC } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import * as icons from ".";

const VIEW_BOX = 24;
const all = Object.entries(icons) as [string, FC<icons.IconProps>][];

/** How many numbers each path command takes. */
const ARGUMENTS: Record<string, number> = {
  m: 2,
  l: 2,
  h: 1,
  v: 1,
  c: 6,
  s: 4,
  q: 4,
  t: 2,
  a: 7,
  z: 0,
};

function parsePath(d: string): { command: string; numbers: number[] }[] {
  return [...d.matchAll(/([a-z])([^a-z]*)/gi)].map(([, command, rest]) => {
    const isArc = command!.toLowerCase() === "a";
    // The two flags of an arc may be written without a space after them.
    const text = isArc
      ? rest!.replace(/(-?[\d.]+[ ,]?-?[\d.]+[ ,]?-?[\d.]+[ ,])([01])[ ,]?([01])[ ,]?/g, "$1$2 $3 ")
      : rest!;
    return { command: command!, numbers: (text.match(/-?(\d*\.\d+|\d+)/g) ?? []).map(Number) };
  });
}

/** Every point where the pen lands. */
function pointsOf(d: string): [number, number][] {
  let [x, y, startX, startY] = [0, 0, 0, 0];
  const points: [number, number][] = [];
  for (const { command, numbers } of parsePath(d)) {
    const kind = command.toLowerCase();
    const isRelative = command === kind;
    if (kind === "z") [x, y] = [startX, startY];
    const size = ARGUMENTS[kind]!;
    for (let i = 0; size > 0 && i < numbers.length; i += size) {
      const step = numbers.slice(i, i + size);
      if (kind === "h") x = step[0]! + (isRelative ? x : 0);
      else if (kind === "v") y = step[0]! + (isRelative ? y : 0);
      else {
        x = step.at(-2)! + (isRelative ? x : 0);
        y = step.at(-1)! + (isRelative ? y : 0);
      }
      if (kind === "m" && i === 0) [startX, startY] = [x, y];
      points.push([x, y]);
    }
  }
  return points;
}

const parse = (markup: string) =>
  new DOMParser().parseFromString(markup, "image/svg+xml").documentElement;
const inside = (value: number) => value >= 0 && value <= VIEW_BOX;

describe.each(all)("the drawing of %s", (_name, Icon) => {
  const markup = renderToStaticMarkup(<Icon />);
  const svg = parse(markup);

  it("can be drawn on a server and used as a file", () => {
    expect(svg.nodeName).toBe("svg");
    expect(svg.getAttribute("xmlns")).toBe("http://www.w3.org/2000/svg");
    expect(svg.querySelector("parsererror")).toBeNull();
  });

  it("has complete paths", () => {
    for (const path of svg.querySelectorAll("path")) {
      const steps = parsePath(path.getAttribute("d")!);
      expect(steps[0]!.command.toLowerCase()).toBe("m");
      for (const { command, numbers } of steps) {
        const size = ARGUMENTS[command.toLowerCase()];
        expect(size, command).toBeDefined();
        if (size) expect(numbers.length % size, `${command} ${numbers}`).toBe(0);
      }
    }
  });

  it("stays inside its box, so nothing is cut off", () => {
    for (const path of svg.querySelectorAll("path")) {
      const outside = pointsOf(path.getAttribute("d")!).filter(
        ([x, y]) => !inside(x) || !inside(y)
      );
      expect(outside).toEqual([]);
    }
    for (const circle of svg.querySelectorAll("circle")) {
      const [cx, cy, r] = ["cx", "cy", "r"].map((name) => Number(circle.getAttribute(name)));
      expect([cx! - r!, cx! + r!, cy! - r!, cy! + r!].every(inside)).toBe(true);
    }
    for (const line of svg.querySelectorAll("line")) {
      for (const name of ["x1", "y1", "x2", "y2"]) {
        expect(inside(Number(line.getAttribute(name)))).toBe(true);
      }
    }
  });

  it("leaves its color and line width to the svg around it", () => {
    for (const shape of svg.querySelectorAll("*")) {
      for (const name of ["stroke", "fill", "stroke-width", "style"]) {
        expect(shape.hasAttribute(name), `${shape.nodeName} ${name}`).toBe(false);
      }
    }
    expect(svg.getAttribute("fill")).toBe("none");
    expect(svg.getAttribute("stroke-width")).toBe("1.5");
    expect(svg.getAttribute("stroke-linecap")).toBe("round");
  });
});
