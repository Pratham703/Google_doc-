import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import prettier from "eslint-config-prettier";

export default [
  // 🔹 Base JS rules
  js.configs.recommended,

  // 🔹 React Popup (Browser + JSX)
  {
    files: ["src/popup/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
      },
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "@typescript-eslint": tseslint,
    },
    settings: {
      react: { version: "detect" },
    },
    rules: {
      "react/react-in-jsx-scope": "off",
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },

  // 🔹 Content Scripts (Browser, no JSX)
  {
    files: ["src/content/**/*.ts"],
    languageOptions: {
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
      },
    },
  },

  // 🔹 Background Service Worker
  {
    files: ["src/background/**/*.ts"],
    languageOptions: {
      globals: {
        console: "readonly",
        chrome: "readonly",
      },
    },
  },

  // 🔹 Node-only config files
  {
    files: ["vite.config.ts"],
    languageOptions: {
      globals: {
        process: "readonly",
        __dirname: "readonly",
      },
    },
  },

  // 🔹 Disable formatting rules (Prettier handles it)
  prettier,
];
