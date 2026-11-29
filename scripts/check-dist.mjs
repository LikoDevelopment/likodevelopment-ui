// Smoke test of the built package: the server entry must load and render in plain Node.
import { readFile } from "node:fs/promises";
import { fileURLToPath, URL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const pkg = JSON.parse(await readFile(`${root}package.json`, "utf8"));
const server = await import(`${root}dist/server.js`);

const source = await readFile(`${root}src/server.js`, "utf8");
const expected = source.match(/export\s*\{\s*render\w+\s*\}/g)?.length ?? 0;

const renderers = Object.keys(server).filter((name) => name.startsWith("render"));
if (renderers.length !== expected) throw new Error(`Expected ${expected} render functions, found ${renderers.length}`);
for (const name of renderers) {
    if (typeof server[name] !== "function") throw new Error(`${name} is not a function`);
}

const markup = server.renderCard({ heading: "Package check", tags: [{ label: "ok" }] });
if (!markup.includes("<h3>Package check</h3>")) throw new Error(`Unexpected markup: ${markup}`);

for (const target of Object.values(pkg.exports)) {
    const file = typeof target === "string" ? target : target.default;
    if (file.includes("*")) continue;
    await readFile(`${root}${file}`);
}

console.log(`dist OK: ${renderers.length} render functions, all export targets present`);
