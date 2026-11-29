// Smoke test of the built package: the server entry must load and render in plain Node.
import { readFile } from "node:fs/promises";
import { fileURLToPath, URL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const pkg = JSON.parse(await readFile(`${root}package.json`, "utf8"));
const server = await import(`${root}dist/server.js`);

const renderers = Object.keys(server).filter((name) => name.startsWith("render"));
if (renderers.length < 17) throw new Error(`Expected at least 17 render functions, found ${renderers.length}`);

const markup = server.renderCard({ heading: "Package check", tags: [{ label: "ok" }] });
if (!markup.includes("<h3>Package check</h3>")) throw new Error(`Unexpected markup: ${markup}`);

for (const target of Object.values(pkg.exports)) {
    const file = typeof target === "string" ? target : target.default;
    if (file.includes("*")) continue;
    await readFile(`${root}${file}`);
}

console.log(`dist OK: ${renderers.length} render functions, all export targets present`);
