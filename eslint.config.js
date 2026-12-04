import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";

// Jalankan: npm run lint
export default [
  { ignores: ["dist", "node_modules", "supabase"] },
  {
    files: ["**/*.{js,jsx,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "react-hooks": reactHooks },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      // Variabel berawalan huruf besar dianggap komponen JSX (dipakai lewat <Nama />).
      "no-unused-vars": ["warn", { varsIgnorePattern: "^[A-Z_]", argsIgnorePattern: "^[A-Z_]" }],
    },
  },
  { files: ["scripts/**", "vite.config.js", "eslint.config.js"], languageOptions: { globals: { ...globals.node } } },
];
