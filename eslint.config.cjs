const js = require("@eslint/js");
const tsParser = require("@typescript-eslint/parser");
const tsPlugin = require("@typescript-eslint/eslint-plugin");

/** @type {import("eslint").Linter.FlatConfig[]} */
module.exports = [
  // Ignorar cosas que no queremos analizar
  {
    ignores: ["dist/**", "node_modules/**"],
  },

  // Reglas recomendadas para JavaScript en general
  js.configs.recommended,

  // Config para TypeScript (src y tests)
  {
    files: ["src/**/*.{ts,tsx}", "tests/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: __dirname,
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      // Reglas recomendadas de TypeScript
      ...tsPlugin.configs.recommended.rules,
      ...tsPlugin.configs["recommended-requiring-type-checking"].rules,

      // Ajustes a tu gusto
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "warn",

      // 👇 Desactivar no-undef para TS (TS ya se encarga)
      "no-undef": "off",
    },
  },
];
