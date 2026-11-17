import path from "node:path"

import { defineConfig } from "tsup"

const srcDirectory = path.resolve("src")

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  platform: "node",
  target: "node22",
  outDir: "dist",
  clean: true,
  sourcemap: true,
  noExternal: ["@shiori/shared"],
  esbuildOptions(options) {
    options.alias = {
      "@": srcDirectory,
    }
  },
})
