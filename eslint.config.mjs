// @ts-check
import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import astro from "eslint-plugin-astro";
import checkFile from "eslint-plugin-check-file";
import sonarjs from "eslint-plugin-sonarjs";
import globals from "globals";
import tseslint from "typescript-eslint";

// Task markers in comments must point at an issue, as in `TODO(#123)` or `TODO(https://...)`.
// The other two classic markers are not allowed at all.
const TODO_REFERENCE = /\bTODO\((?:#\d+|https:\/\/[^)\s]+)\)/g;
const BARE_MARKER = /\b(TODO|FIXME|XXX)\b/g;

/** @type {import("eslint").Rule.RuleModule} */
const todoReferenceRule = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      bareTodo:
        "Use `TODO(#issue)` or `TODO(https://...)` with a reference; FIXME and XXX are not allowed.",
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          const markers = comment.value.match(BARE_MARKER) ?? [];
          if (markers.length === 0) continue;
          const referenced = comment.value.match(TODO_REFERENCE)?.length ?? 0;
          const todos = markers.filter((marker) => marker === "TODO").length;
          const others = markers.length - todos;
          if (others + (todos - referenced) > 0) {
            context.report({ loc: comment.loc, messageId: "bareTodo" });
          }
        }
      },
    };
  },
};

export default defineConfig([
  {
    ignores: ["dist/**", ".astro/**", "node_modules/**", "public/**", ".vale/**"],
  },
  {
    linterOptions: { reportUnusedDisableDirectives: "error" },
  },
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...astro.configs["flat/recommended"],
  ...astro.configs["flat/jsx-a11y-strict"],
  sonarjs.configs.recommended,
  {
    files: ["**/*.{ts,mjs}"],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    files: ["**/*.astro"],
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: [".astro"],
      },
    },
  },
  {
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
      eqeqeq: ["error", "always"],
      "no-console": "error",
    },
  },
  {
    files: ["**/*.mjs"],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    files: ["scripts/**/*.ts"],
    languageOptions: { globals: globals.node },
    rules: { "no-console": "off", "sonarjs/no-os-command-from-path": "off" },
  },
  {
    files: ["**/*.{ts,mjs,astro}"],
    plugins: {
      local: { rules: { "todo-reference": todoReferenceRule } },
    },
    rules: {
      "sonarjs/no-commented-code": "error",
      "sonarjs/todo-tag": "off",
      "sonarjs/fixme-tag": "off",
      "local/todo-reference": "error",
    },
  },
  {
    files: ["**/*.{ts,mjs}"],
    plugins: { "check-file": checkFile },
    rules: {
      "check-file/filename-naming-convention": [
        "error",
        { "**/*.{ts,mjs}": "KEBAB_CASE" },
        { ignoreMiddleExtensions: true },
      ],
      "check-file/folder-naming-convention": [
        "error",
        { "src/**": "KEBAB_CASE", "scripts/**": "KEBAB_CASE" },
      ],
    },
  },
  {
    // Astro names dynamic routes with brackets, as in `src/pages/[locale]/[...slug].md.ts`.
    files: ["src/pages/**/*.ts"],
    plugins: { "check-file": checkFile },
    rules: {
      "check-file/filename-naming-convention": [
        "error",
        { "src/pages/**/!([[]*).ts": "KEBAB_CASE" },
        { ignoreMiddleExtensions: true },
      ],
      "check-file/folder-naming-convention": ["error", { "src/pages/**/!([[]*)": "KEBAB_CASE" }],
    },
  },
  {
    files: ["src/components/**/*.astro", "src/layouts/**/*.astro"],
    plugins: { "check-file": checkFile },
    rules: {
      "check-file/filename-naming-convention": ["error", { "**/*.astro": "PASCAL_CASE" }],
    },
  },
]);
