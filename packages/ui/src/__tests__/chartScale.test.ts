import { describe, expect, it } from "vitest";
import { chartColor, getTicks } from "../chartScale";

describe("getTicks", () => {
  it("covers every value with round steps from zero", () => {
    expect(getTicks([120, 387])).toEqual([0, 100, 200, 300, 400]);
  });

  it("extends below zero for negative values", () => {
    const ticks = getTicks([-30, 80]);
    expect(ticks[0]).toBeLessThanOrEqual(-30);
    expect(ticks).toContain(0);
    expect(ticks[ticks.length - 1]).toBeGreaterThanOrEqual(80);
  });

  it("does not leak floating point noise", () => {
    expect(getTicks([0.1, 0.35])).toEqual([0, 0.1, 0.2, 0.3, 0.4]);
  });

  it("still returns an axis for empty or all-zero data", () => {
    expect(getTicks([])).toEqual([0, 1]);
    expect(getTicks([0, 0])).toEqual([0, 1]);
  });
});

it("never repeats a color for a different series among the first five", () => {
  expect(new Set([0, 1, 2, 3, 4].map(chartColor)).size).toBe(5);
  expect(chartColor(5)).toBe("var(--st-muted)");
});
