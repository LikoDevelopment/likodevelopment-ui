// Builds example/index.html exactly like a static site generator would:
// the HTML is rendered in Node with the server entry, the browser only loads CSS and the client script.
// Run `npm run build` first, then serve the repository root, for example `npx vite preview --outDir .`.
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath, URL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const { renderCardFilter, renderCardStack, renderFlipCardGrid, renderMetaList } = await import(`${root}dist/server.js`);

const cards = [
    {
        heading: "Survive It: Frozen",
        text: "A survival game in an icy wilderness.",
        tags: [{ label: "Game" }, { label: "Steam" }],
        buttonLabel: "Open",
        buttonUrl: "#",
    },
    {
        heading: "BIM Workshop VR",
        text: "Virtual reality training for building information modelling.",
        tags: [{ label: "VR" }],
        buttonLabel: "Open",
        buttonUrl: "#",
    },
    { heading: "Pen Game", text: "A small game prototype.", tags: [{ label: "Game" }] },
];

const page = `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>likodevelopment-ui example</title>
    <link rel="stylesheet" href="../dist/styles.css">
    <script type="module" src="../dist/client.js"></script>
</head>
<body>
    <main class="mx-auto max-w-6xl px-6 py-12">
        <h1>Server-rendered example</h1>
        <p>All markup on this page was written by Node. Disable JavaScript and everything stays readable.</p>
        <div class="flex flex-col gap-10 lg:flex-row">
            <aside class="lg:w-64">${renderMetaList({
                items: [
                    { label: "Rendered", value: "At build time" },
                    { label: "JavaScript", value: "Only for behaviour" },
                ],
            })}</aside>
            <div class="flex-1">${renderCardStack({
                cards: [
                    { textTitle: "One", text: "First card" },
                    { textTitle: "Two", text: "Second card" },
                ],
                orientation: "landscape",
            })}</div>
        </div>
        <section class="mt-16">${renderCardFilter({ filterLabel: "Filter by:", cards })}</section>
        <section class="mt-16">${renderFlipCardGrid({
            heading: "Flip cards",
            cards: [
                { heading: "Front", text: "Back side text" },
                { heading: "Another", text: "More text" },
            ],
        })}</section>
    </main>
</body>
</html>
`;

await mkdir(`${root}example`, { recursive: true });
await writeFile(`${root}example/index.html`, page);
console.log("Wrote example/index.html");
