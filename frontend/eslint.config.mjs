// Configuration ESLint plate. Assemble les règles Next.js et TypeScript et retire les répertoires de sortie du périmètre de lint.

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Dev build output, and the per-PID directories an older override left.
    ".next-dev/**",
    ".next-dev-*/**",
  ]),
  {
    rules: {
      // Kept off: the French copy is full of apostrophes, and <img> is used
      // deliberately where next/image brings nothing.
      "react/no-unescaped-entities": "off",
      "@next/next/no-img-element": "off",
      "@next/next/no-css-tags": "off"
    }
  }
]);

export default eslintConfig;
