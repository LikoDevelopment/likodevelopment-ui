import { afterEach, describe, expect, it } from "vitest";

import "../../src/client.js";
import { renderTag } from "../../src/components/atoms/tag.js";
import { storyCases } from "../support/stories.js";

const cases = storyCases();
const TAGS = [
    "liko-tag",
    "liko-flip-card",
    "liko-filter-bar",
    "liko-pagination",
    "liko-card-filter",
    "liko-card-grid",
    "liko-card-stack",
    "liko-scroll-top",
    "liko-site-footer",
    "liko-site-header",
];

/**
 * Serialises markup the way the browser parses it, without upgrading custom elements:
 * the content of a <template> lives in an inert document.
 * @param {string} markup
 */
const parsed = (markup) => {
    const template = document.createElement("template");
    template.innerHTML = markup;
    return template.innerHTML;
};

afterEach(() => {
    document.body.innerHTML = "";
});

describe("client behaviour", () => {
    it("defines every custom element the render functions emit", () => {
        for (const tag of TAGS) expect(customElements.get(tag), tag).toBeDefined();
        const emitted = new Set(cases.flatMap((c) => c.render(c.args).match(/<liko-[a-z-]+/g) || []));
        for (const tag of emitted) expect(customElements.get(tag.slice(1)), tag).toBeDefined();
    });

    it.each(cases.map((c) => [c.id, c]))("%s: upgrading leaves the server markup untouched", (_, { render, args }) => {
        const markup = render(args);
        const container = document.createElement("div");
        document.body.append(container);
        container.innerHTML = markup;
        expect(container.innerHTML).toBe(parsed(markup));
    });

    it("re-attaches listeners when an element is moved", () => {
        document.body.innerHTML = renderTag({ label: "Move me", toggleable: true });
        const tag = /** @type {HTMLElement} */ (document.querySelector("liko-tag"));
        const target = document.createElement("section");
        document.body.append(target);
        target.append(tag); // disconnect + connect
        let toggles = 0;
        document.addEventListener("toggle", () => toggles++);
        /** @type {HTMLButtonElement} */ (tag.querySelector("button")).click();
        expect(toggles).toBe(1);
        expect(tag.querySelector("button")?.getAttribute("aria-pressed")).toBe("true");
    });
});
