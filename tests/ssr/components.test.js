import { describe, expect, it } from "vitest";

import * as server from "../../src/server.js";
import { storyCases } from "../support/stories.js";

const cases = storyCases();

describe("server rendering", () => {
    it("runs without a DOM", () => {
        expect(typeof document).toBe("undefined");
        expect(typeof window).toBe("undefined");
        expect(typeof customElements).toBe("undefined");
    });

    it("covers every exported render function with at least one story", () => {
        const exported = Object.entries(server).filter(([name]) => name.startsWith("render"));
        const covered = new Set(cases.map((c) => c.render));
        for (const [name, render] of exported) {
            expect(covered.has(render), `${name} has no story`).toBe(true);
        }
    });

    it.each(cases.map((c) => [c.id, c]))("%s renders valid markup", (_, { render, args }) => {
        const markup = render(args);
        expect(typeof markup).toBe("string");
        expect(markup.length).toBeGreaterThan(0);
        // Typical signs of a missing prop or an object that slipped into the template.
        expect(markup).not.toMatch(/undefined|\[object Object\]|NaN/);
        expect(markup).toMatchSnapshot();
    });

    it("renders nothing for empty collections", () => {
        expect(server.renderBlogOverview({ posts: [] })).toBe("");
        expect(server.renderCardStack({ cards: [] })).toBe("");
        expect(server.renderFlipCardGrid({ cards: [] })).toBe("");
        expect(server.renderButtonList({ buttons: [] })).toBe("");
        expect(server.renderPagination({ total: 1 })).toBe("");
    });

    it("forwards the page sizes to the card grid", () => {
        const cards = Array.from({ length: 5 }, (_, index) => ({ heading: `Card ${index}` }));
        for (const render of [server.renderCardFilter, server.renderCardGridPage]) {
            const markup = render({ cards, pageSize: 4, mobilePageSize: 2 });
            expect(markup).toContain('data-page-size="4"');
            expect(markup).toContain('data-mobile-page-size="2"');
        }
    });

    it("escapes content from the CMS", () => {
        const markup = server.renderCard({
            heading: "<img src=x onerror=alert(1)>",
            text: "Tom & Jerry",
            imageSrc: "javascript:alert(1)",
            tags: [{ label: '"><script>' }],
        });
        expect(markup).not.toContain("<img src=x");
        expect(markup).not.toContain("<script>");
        expect(markup).toContain("&lt;img src=x onerror=alert(1)&gt;");
        expect(markup).toContain("Tom &amp; Jerry");
        expect(markup).toContain('src="#"');
    });
});
