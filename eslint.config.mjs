import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import storybookPlugin from "eslint-plugin-storybook";
import globals from "globals";

const sharedRules = {
    "no-console": ["warn", { allow: ["warn", "error"] }],
    quotes: ["warn", "double", { avoidEscape: true, allowTemplateLiterals: true }],
    semi: ["warn", "always"],
};

export default defineConfig([
    {
        ignores: ["dist/**", "storybook-static/**", "cdn/**", "example/**", "!.storybook"],
    },
    js.configs.recommended,
    {
        files: ["src/**/*.js", "stories/**/*.js", "tests/**/*.js", ".storybook/**/*.js"],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: "module",
            globals: globals.browser,
        },
        rules: sharedRules,
    },
    {
        // Render functions must run without a DOM: no browser globals allowed outside `*.element.js`.
        files: ["src/**/*.js"],
        ignores: ["src/**/*.element.js", "src/core/element.js", "src/client.js"],
        rules: {
            "no-restricted-globals": ["error", "window", "document", "customElements", "HTMLElement", "navigator"],
        },
    },
    {
        files: ["scripts/**/*.mjs", "*.config.js", "eslint.config.mjs"],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: "module",
            globals: globals.node,
        },
        rules: { ...sharedRules, "no-console": "off" },
    },
    ...storybookPlugin.configs["flat/recommended"],
]);
