# likodevelopment-ui

Server-side-ready UI components for likodevelopment.com and other sites, in plain JavaScript.

Every component is a **render function** that returns an HTML string. It runs in Node, in any static site generator (Astro, Eleventy, …), on an edge runtime or in the browser, because it never touches the DOM. The few components that need interactivity (flip cards, card stack, filters, pagination, "Show more", toggle tags) also have a small **custom element** that attaches behaviour to that server-rendered HTML. It never rebuilds the markup, so pages are complete and readable before any JavaScript runs.

- 📄 **HTML first**: content is in the HTML for SEO, no-JS visitors and fast first paint
- 🧩 **Vanilla JS**: no framework, no runtime dependencies, only standard custom elements
- 🛡️ **Escaped by default**: all values are HTML-escaped, script URLs are neutralised
- 🔤 **Typed**: JSDoc types checked by TypeScript (`tsc --checkJs`), `.d.ts` files shipped
- 🎨 **Tailwind CSS v4** with the Liko design tokens, shipped as one prebuilt `styles.css`
- 📖 **Storybook** (`@storybook/html-vite`): stories call the same render functions as the sites

## Getting started

Use the Node.js version from `.nvmrc`:

```bash
nvm use
npm install
npx playwright install chromium firefox webkit   # needed once for the browser tests
npm start          # Storybook on http://localhost:6006
```

## Using the components

### Install

Until the package is published to a registry, install it from git or from a release archive (see [Releasing](#releasing)):

```bash
npm install github:LikoDevelopment/likodevelopment-ui#v0.1.0
# or the prebuilt tarball attached to the GitHub release:
npm install https://github.com/LikoDevelopment/likodevelopment-ui/releases/download/v0.1.0/likodevelopment-ui-0.1.0.tgz
```

### Render on the server

```js
import { renderCard, renderCardStack } from "@likodevelopment/ui";

const html = renderCard({
    heading: "Survive It: Frozen",
    text: "A survival game in an icy wilderness.",
    imageSrc: "/img/surviveit/logo.webp",
    imageAlt: "Survive It: Frozen logo",
    buttonLabel: "View on Steam",
    buttonUrl: "https://store.steampowered.com/",
    buttonTarget: "_blank",
    tags: [{ label: "Game" }],
});
```

Every render function takes one props object and returns a string. All props are documented with JSDoc, so editors show autocomplete and type errors.

### Add styles and behaviour in the page

```html
<link rel="stylesheet" href="/node_modules/@likodevelopment/ui/dist/styles.css">
<!-- Only needed on pages with interactive components -->
<script type="module" src="/node_modules/@likodevelopment/ui/dist/client.js"></script>
```

With a bundler, import them instead:

```js
import "@likodevelopment/ui/styles.css";
import "@likodevelopment/ui/client"; // all behaviours, a few kB gzipped
// or only what a page uses:
import "@likodevelopment/ui/elements/card-stack";
```

### Astro

```astro
---
import { renderHomePage } from "@likodevelopment/ui";
import "@likodevelopment/ui/styles.css";

const data = await getHomePageFromSanity(); // your data source
---
<Fragment set:html={renderHomePage(data)} />
<script>
    import "@likodevelopment/ui/client";
</script>
```

The same works in Eleventy (`{{ renderCard(card) | safe }}`), in an Express handler or in any other tool that writes HTML.

### Events

Interactive components emit bubbling custom events once the client script is loaded:

| Element            | Event                | `detail`                                |
| ------------------ | -------------------- | --------------------------------------- |
| `liko-tag`         | `toggle`             | `{ label, active }`                     |
| `liko-filter-bar`  | `filter-change`      | `{ activeTags }`                        |
| `liko-card-filter` | `card-filter-change` | `{ activeTags, visible }`, `visible` counts the matches on all pages |
| `liko-card-grid`   | `show-more`          | `{ visible, total }`                    |
| `liko-pagination`  | `page-change`        | `{ index, total }`                      |
| `liko-flip-card`   | `flip`               | `{ flipped }`                           |
| `liko-card-stack`  | `card-change`        | `{ index, total }`                      |

Buttons without a URL are plain `<button>` elements. They carry a `data-action` attribute (`card-button`, `page-button`, `login`, `logout`, `create-account`), so a page can handle them with one delegated listener:

```js
document.addEventListener("click", (event) => {
    if (event.target.closest('[data-action="page-button"]')) openContactForm();
});
```

## Project structure

```
src/
  core/
    html.js              html`` template tag, escaping, attr(), styles(), safeUrl()
    element.js           LikoElement base class for client behaviour
    icons.js, tw.js      SVG icons, Tailwind class helper
  components/<level>/
    card-stack.js        render function (server-safe, no DOM)
    card-stack.element.js  client behaviour (browser only, optional)
  server.js              package entry: all render functions
  client.js              registers all custom elements
  styles.css             Tailwind entry: fonts, theme, utilities, base styles
stories/                 Storybook stories, shared fixtures and helpers
tests/ssr/               Node tests of the render functions
tests/browser/           browser tests: upgrading keeps the server markup
scripts/                 Lighthouse runner, dist check, CDN and example builders
```

## Writing a new component

1. **Render function** in `src/components/<level>/my-thing.js`. Use `html` for markup and `tw` for classes, never browser globals (ESLint enforces this):

    ```js
    import { html, toRenderer } from "../../core/html.js";

    /**
     * @typedef {object} MyThingProps
     * @property {string} title
     * @property {string} [text]
     */

    /** @param {MyThingProps} props */
    export const myThingTemplate = ({ title, text }) =>
        html`<div class="rounded-lg bg-background-80 p-4"><h3>${title}</h3>${text ? html`<p>${text}</p>` : ""}</div>`;

    export const renderMyThing = toRenderer(myThingTemplate);
    ```

    Compose components with their `...Template` functions (they return trusted markup). The public `render...` functions return strings for consumers.

2. **Behaviour (only if needed)** in `my-thing.element.js`. Wrap the markup in a `<my-thing>` tag in the template, keep all state in attributes (`aria-pressed`, `data-*`) and style it with Tailwind variants such as `aria-pressed:` or `group-data-open:`, so the element only flips attributes:

    ```js
    import { define, LikoElement } from "../../core/element.js";

    export class MyThing extends LikoElement {
        /** @param {AbortSignal} signal */
        setup(signal) {
            this.addEventListener("click", () => this.toggleAttribute("data-open"), { signal });
        }
    }

    define("my-thing", MyThing);
    ```

    Import it in `src/client.js`. Vite turns every `*.element.js` into its own entry (`elements/my-thing.js`).

3. **Export** the render function from `src/server.js`.

4. **Story** in `stories/<level>/MyThing.stories.js`. Set `parameters.liko.render` to the render function, the test suites use it to render every story on the server and in the browser:

    ```js
    import { renderMyThing } from "../../src/components/molecules/my-thing.js";

    export default {
        title: "Molecules/MyThing",
        tags: ["autodocs"],
        parameters: { liko: { render: renderMyThing } },
        render: (args) => renderMyThing(args),
    };

    export const Default = { args: { title: "Hello" } };
    ```

    For events, wrap the markup with `mount()` from `stories/support/mount.js` and add a `play` function for an interaction test.

5. Run `npm run test:ssr -- -u` once to write the new snapshots, and review them.

## Checks

| Command                 | What it checks |
| ----------------------- | -------------- |
| `npm run lint`          | Prettier, ESLint (including "no DOM in render functions") and the TypeScript type check |
| `npm run test:ssr`      | Render functions in plain Node without a DOM: every story renders, HTML snapshots, escaping, no `undefined` in the output |
| `npm run test:a11y`     | Every story in Chromium: renders, passes its `play` interaction test and the axe accessibility checks |
| `npm run test:browsers` | The Storybook tests plus the hydration tests in Chromium, Firefox and WebKit. Hydration test: upgrading the custom elements leaves the server markup exactly as it was |
| `npm run test:dist`     | The built package loads and renders in Node, all export targets exist |
| `npm run test:lighthouse` | Builds Storybook and audits the page stories against the budgets in `lighthouse.config.json` |
| `npm run chromatic`     | Visual regression tests in Chromatic |
| `npm test`              | All Vitest projects (ssr, storybook, hydration) |

The browser tests (and `npm test`, which includes them) need the Playwright browsers, installed once during [Getting started](#getting-started).

Every pull request runs all of these in `.github/workflows/pull-request-checks.yml`. For Chromatic, create a project for this repository at chromatic.com and add its token as the `CHROMATIC_PROJECT_TOKEN` repository secret.

## Building

```bash
npm run build
```

writes `dist/`:

- `server.js`: all render functions (Node and browser)
- `client.js`: registers all custom elements
- `elements/*.js`: one entry per custom element
- `styles.css`: Tailwind output with only the classes the components use, plus fonts in `assets/fonts/`
- `types/`: TypeScript declarations

To see the package used like a static site would use it, run `npm run build && npm run build:example` and serve the repository root (for example `python3 -m http.server`). `example/index.html` is rendered in Node and only loads `dist/styles.css` and `dist/client.js`.

## NPM package

```bash
npm run package:check   # list the package contents
npm run package         # writes artifacts/likodevelopment-ui-<version>.tgz
```

Install the archive in another project with `npm install /path/to/artifacts/likodevelopment-ui-0.1.0.tgz`.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): description`. The release notes are generated from these messages, so write them for humans — describe the change, not the implementation.

Common types: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. The scope is optional but useful, e.g. `feat(card): add flip animation` or `fix(filter-bar): restore aria-pressed state`. Commits that do not follow the convention still land in the notes under "Other"; `chore` commits are left out.

## Releasing

Releases are tag-driven. Bump the version and push the tag:

```bash
npm version patch   # bumps package.json, commits and creates tag v<version> (or minor / major)
git push --follow-tags
```

`.github/workflows/release.yml` then lints, runs the SSR tests, packs the tarball, smoke-tests `dist/` and creates the GitHub release. The notes are generated by [git-cliff](https://git-cliff.org) from the [Conventional Commits](#commit-messages) since the previous tag — grouped by type and attached as `release-notes.md` alongside `artifacts/likodevelopment-ui-<version>.tgz`. The workflow refuses to build when the tag does not match the version in `package.json`, so always tag with `npm version` rather than by hand.

Consumers pin a release with `npm install github:LikoDevelopment/likodevelopment-ui#v<version>` or the release tarball URL — no build step needed on their side for the tarball.

## Static hosting / CDN

```bash
npm run build:cdn
```

copies `dist/` to `cdn/<version>/`, with the version from `package.json`. Publish every release to an immutable path and serve it with long-lived cache headers:

```html
<link rel="stylesheet" href="/ui/0.1.0/styles.css">
<script type="module" src="/ui/0.1.0/client.js"></script>
```

Never overwrite a published version, consumers upgrade by changing the version in the URL.

## Project rules

- **Render functions stay pure**: no DOM, no browser globals, no side effects. Same props, same HTML.
- **Behaviour never re-renders**: custom elements attach listeners and flip attributes. If something has to look different, express it as an attribute plus a Tailwind variant.
- **Use Tailwind utility classes**, wrapped in `tw` so Prettier sorts them. Custom CSS only in exceptional cases.
- **Accessible by default**: real `<button>` and `<a>` elements, `aria-pressed` / `aria-current` for state, `inert` for hidden content, labels on icon buttons.
- **Naming**: files in kebab-case (`card-stack.js`), render functions `renderCardStack`, templates `cardStackTemplate`, custom elements `liko-card-stack` with class `LikoCardStack`.
