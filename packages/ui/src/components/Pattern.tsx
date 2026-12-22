import * as React from "react";
import { cn } from "../utils";

const markShapes = (
  <>
    <rect x="28" y="2" width="8" height="32" rx="4" />
    <rect x="12" y="14" width="40" height="8" rx="4" />
    <rect x="30" y="32" width="4" height="40" rx="2" />
    <rect x="34" y="53" width="13" height="5" rx="2.5" />
    <rect x="34" y="64" width="9" height="5" rx="2.5" />
  </>
);

// Each tile repeats seamlessly. All draw with currentColor, so tint with a text class.
const tiles = {
  mark: {
    size: [96, 112],
    content: (
      <g fill="currentColor">
        <g transform="translate(10 10) scale(.45)">{markShapes}</g>
        <g transform="translate(58 66) scale(.45)">{markShapes}</g>
      </g>
    ),
  },
  arches: {
    size: [48, 48],
    content: (
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M0 48V24a24 24 0 0 1 48 0v24" />
        <path d="M8 48V24a16 16 0 0 1 32 0v24" />
        <path d="M16 48V24a8 8 0 0 1 16 0v24" />
      </g>
    ),
  },
  quatrefoil: {
    size: [56, 56],
    content: (
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 20a8 8 0 1 1 16 0a8 8 0 1 1 0 16a8 8 0 1 1-16 0a8 8 0 1 1 0-16Z" />
        <path d="M28 0v12M28 44v12M0 28h12M44 28h12" />
      </g>
    ),
  },
  grid: {
    size: [32, 32],
    content: <path d="M32 0H0v32" fill="none" stroke="currentColor" />,
  },
  dots: {
    size: [20, 20],
    content: <circle cx="10" cy="10" r="1.5" fill="currentColor" />,
  },
  weave: {
    size: [32, 32],
    content: (
      <path
        d="M0 8h16M16 24h16M8 16v16M24 0v16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    ),
  },
} as const;

export type PatternName = keyof typeof tiles;

export interface PatternProps {
  name: PatternName;
  /** Size of one tile, relative to the original */
  scale?: number;
  /** Fades the pattern out toward one edge */
  fade?: "none" | "left" | "right" | "bottom";
  /** Set color and strength here, for example `text-primary opacity-20` */
  className?: string;
}

const fadeClasses = {
  none: "",
  left: "[mask-image:linear-gradient(to_left,black,transparent)]",
  right: "[mask-image:linear-gradient(to_right,black,transparent)]",
  bottom: "[mask-image:linear-gradient(to_bottom,black,transparent)]",
};

/**
 * Brand pattern that fills its nearest positioned parent. Decorative only.
 *
 * @example
 * ```tsx
 * <div className="relative overflow-hidden bg-accent">
 *   <Pattern name="arches" className="text-primary opacity-20" />
 * </div>
 * ```
 */
const Pattern = ({ name, scale = 1, fade = "none", className }: PatternProps) => {
  const id = React.useId();
  const { size, content } = tiles[name];
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", fadeClasses[fade], className)}
    >
      <defs>
        <pattern
          id={id}
          width={size[0]}
          height={size[1]}
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          {content}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};
Pattern.displayName = "Pattern";

export { Pattern };
