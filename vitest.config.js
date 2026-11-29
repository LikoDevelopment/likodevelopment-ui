import path from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig, mergeConfig } from "vitest/config";

import viteConfig from "./vite.config.js";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const testBrowsers = (process.env.TEST_BROWSERS || "chromium").split(",");
// A fresh object per project: Vitest annotates the browser instances with the project name.
const browser = () => ({
    enabled: true,
    provider: playwright({}),
    headless: true,
    instances: testBrowsers.map((name) => ({ browser: name })),
});

export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            projects: [
                {
                    // Every story: renders, passes its play function and the axe accessibility checks.
                    extends: true,
                    plugins: [
                        storybookTest({
                            configDir: path.join(dirname, ".storybook"),
                            storybookScript: "npm run storybook -- --no-open",
                        }),
                    ],
                    test: {
                        name: "storybook",
                        testTimeout: 30000,
                        browser: browser(),
                    },
                },
                {
                    // Client behaviour attaches to server-rendered markup without changing it.
                    extends: true,
                    test: {
                        name: "hydration",
                        include: ["tests/browser/**/*.test.js"],
                        browser: browser(),
                    },
                },
                {
                    // Render functions run in plain Node, without any DOM.
                    extends: true,
                    test: {
                        name: "ssr",
                        include: ["tests/ssr/**/*.test.js"],
                        environment: "node",
                    },
                },
            ],
        },
    }),
);
