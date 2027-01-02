import js from "@eslint/js";
import tseslint from "typescript-eslint";

// Mirrors apps/web/eslint.config.mjs. eslint-config-next is not used:
// its v16 build requires zod/v4, while this repo is pinned to zod 3.
const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "__tests__/**"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      globals: {
        window: "readonly",
        document: "readonly",
        navigator: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        localStorage: "readonly",
        fetch: "readonly",
        process: "readonly",
        console: "readonly",
        module: "readonly",
        require: "readonly",
        __dirname: "readonly",
      },
    },
    rules: {
      "no-unused-vars": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-require-imports": "warn",
      "no-undef": "off",
    },
  },
];

export default eslintConfig;
