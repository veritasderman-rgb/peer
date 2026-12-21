import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    /* Pravidla React Compileru z eslint-plugin-react-hooks 7: současné nálezy jsou hlavně záměrné vzory
       (stav dostupný až v prohlížeči po hydrataci, Date.now() v serverové komponentě). Zůstávají vidět
       jako varování; přepis by měnil chování, takže patří do samostatné změny. */
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/purity": "warn",
    },
  },
  // Výchozí ignorované cesty z eslint-config-next, k tomu výstupy Playwrightu.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "test-results/**", "playwright-report/**"]),
]);
