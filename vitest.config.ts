import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  cacheDir: "./.cache/vite",
  test: {
    environment: "jsdom",
    include: ["src/**/__tests__/**/*.test.{ts,tsx}", "src/**/*.test.{ts,tsx}"],
    exclude: ["**/*.stories.*"],
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
