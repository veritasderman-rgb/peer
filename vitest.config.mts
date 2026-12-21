import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/* Jednotkové testy čisté logiky (unit/). Složka tests/ patří Playwrightu. */
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  test: { include: ["unit/**/*.test.ts"], environment: "node" },
});
