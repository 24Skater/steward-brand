import node from "@steward-apps/eslint-config/node";
import react from "@steward-apps/eslint-config/react";

const nodeFiles = ["**/scripts/**", "**/build/**", "**/*.config.*", "tests/**"];

export default [
  { ignores: ["**/generated/**", "**/dist-ssr/**", ".agents/**", ".codegraph/**"] },
  ...react,
  ...node.map((config) => (config.ignores ? config : { ...config, files: nodeFiles })),
  {
    rules: {
      // Lists here are static or drawn from their position, so an index is a stable key.
      "react/no-array-index-key": "off",
      // Every component exports its props type, even when it adds nothing yet.
      "@typescript-eslint/no-empty-object-type": [
        "error",
        { allowInterfaces: "with-single-extends" },
      ],
    },
  },
];
