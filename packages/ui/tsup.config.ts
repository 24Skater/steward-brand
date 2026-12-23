import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  external: ["react", "react-dom"],
  sourcemap: true,
  minify: false,
  splitting: false,
  // Next.js server components cannot load React context without this first line.
  banner: { js: '"use client";' },
});
