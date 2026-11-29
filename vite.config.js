import { readdirSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = dirname(fileURLToPath(import.meta.url));
const componentsDir = resolve(root, "src/components");

// Every `*.element.js` becomes its own entry, so pages can load only the behaviour they use:
// `@likodevelopment/ui/elements/card-stack` -> dist/elements/card-stack.js
const elementEntries = Object.fromEntries(
    readdirSync(componentsDir, { recursive: true, encoding: "utf8" })
        .filter((file) => file.endsWith(".element.js"))
        .map((file) => [`elements/${basename(file, ".element.js")}`, resolve(componentsDir, file)]),
);

export default defineConfig({
    base: "./",
    build: {
        outDir: "dist",
        emptyOutDir: true,
        assetsInlineLimit: 0,
        // Plain ES modules for modern browsers and Node, no transpiling of the authored code.
        target: "es2022",
        minify: false,
        rollupOptions: {
            input: {
                server: resolve(root, "src/server.js"),
                client: resolve(root, "src/client.js"),
                ...elementEntries,
                styles: resolve(root, "src/styles.css"),
            },
            preserveEntrySignatures: "exports-only",
            output: {
                entryFileNames: "[name].js",
                chunkFileNames: "chunks/[name]-[hash].js",
                assetFileNames: (assetInfo) => {
                    const name = assetInfo.names?.[0] || "";
                    if (name.endsWith(".css")) return "styles.css";
                    if (/\.(ttf|otf|eot|woff2?)$/.test(name)) return "assets/fonts/[name][extname]";
                    return "assets/[name][extname]";
                },
            },
        },
    },
    css: {
        postcss: "./postcss.config.js",
    },
});
