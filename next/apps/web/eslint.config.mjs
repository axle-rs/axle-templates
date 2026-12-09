import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import oxlint from "@repo/eslint-config/oxlint";
import javascript from "@repo/eslint-config/javascript";

const eslintConfig = defineConfig([
  javascript,
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  oxlint,
]);

export default eslintConfig;
