import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const fromRoot = (path: string) => fileURLToPath(new URL(`../../${path}`, import.meta.url));

export default defineConfig({
  base: "/steward-brand/",
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ["react", "react-dom"],
    // Read library source directly, so the site always shows the current code.
    alias: [
      {
        find: /^@steward-apps\/email-templates$/,
        replacement: fromRoot("packages/email-templates/src/index.ts"),
      },
      { find: /^@steward-apps\/ui$/, replacement: fromRoot("packages/ui/src/index.ts") },
      { find: /^@steward-apps\/icons$/, replacement: fromRoot("packages/icons/src/index.tsx") },
    ],
  },
  ssr: { noExternal: true },
});
