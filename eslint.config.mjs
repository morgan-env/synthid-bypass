import js from "@eslint/js";

export default [
  {
    ignores: ["**/*.json", "node_modules/**", ".git/**"],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
    },
    rules: {},
  },
];
