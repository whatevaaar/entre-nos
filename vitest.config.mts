import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@content": fileURLToPath(new URL("./content", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts", "src/**/__tests__/**/*.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      // Lógica pura testeable. Los módulos solo-cliente (storage/haptics/
      // compartir) dependen de APIs del navegador y se cubren por E2E, no aquí.
      include: [
        "src/lib/shuffle.ts",
        "src/lib/seo.ts",
        "src/lib/listas.ts",
        "src/lib/content.ts",
        "src/lib/types.ts",
      ],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70,
      },
    },
  },
});
