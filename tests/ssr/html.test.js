import { describe, expect, it } from "vitest";

import { attr, escapeHtml, html, raw, safeUrl, styles } from "../../src/core/html.js";

describe("html", () => {
    it("escapes interpolated text and attribute values", () => {
        const name = `<script>alert("x")</script> & 'quotes'`;
        expect(html`<p title="${name}">${name}</p>`.toString()).toBe(
            '<p title="&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;quotes&#39;">&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;quotes&#39;</p>',
        );
    });

    it("keeps nested templates and raw markup unescaped", () => {
        const inner = html`<b>${"<i>"}</b>`;
        expect(html`<p>${inner}${raw("<br>")}</p>`.toString()).toBe("<p><b>&lt;i&gt;</b><br></p>");
    });

    it("joins arrays and skips empty values", () => {
        // The template must stay compact to assert `html` adds nothing.
        // prettier-ignore
        expect(html`<ul>${["a", "b"].map((x) => html`<li>${x}</li>`)}</ul>`.toString()).toBe(
            "<ul><li>a</li><li>b</li></ul>",
        );
        expect(html`${null}${undefined}${false}${true}${0}`.toString()).toBe("0");
    });
});

describe("attr", () => {
    it("renders optional and boolean attributes", () => {
        expect(attr("target", "_blank").toString()).toBe(' target="_blank"');
        expect(attr("target", null).toString()).toBe("");
        expect(attr("inert", true).toString()).toBe(" inert");
        expect(attr("inert", false).toString()).toBe("");
        expect(attr("data-x", '"><script>').toString()).toBe(' data-x="&quot;&gt;&lt;script&gt;"');
    });
});

describe("styles", () => {
    it("serialises declarations and skips empty values", () => {
        expect(styles({ "aspect-ratio": "4 / 3", color: null, opacity: 0 })).toBe("aspect-ratio: 4 / 3; opacity: 0");
    });
});

describe("safeUrl", () => {
    it("neutralises script URLs", () => {
        expect(safeUrl("javascript:alert(1)")).toBe("#");
        expect(safeUrl(" JavaScript:alert(1)")).toBe("#");
        expect(safeUrl("data:text/html,x")).toBe("#");
    });

    it("keeps normal URLs", () => {
        for (const url of ["https://likodevelopment.com", "/press", "#top", "mailto:a@b.c", "img/logo.webp"]) {
            expect(safeUrl(url)).toBe(url);
        }
        expect(safeUrl("")).toBeUndefined();
    });

    it("escapes HTML special characters", () => {
        expect(escapeHtml(`&<>"'`)).toBe("&amp;&lt;&gt;&quot;&#39;");
    });
});
