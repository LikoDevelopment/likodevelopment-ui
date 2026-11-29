import { html, toRenderer } from "../../core/html.js";
import { buttonListTemplate } from "../molecules/button-list.js";
import { metaListTemplate } from "../molecules/meta-list.js";
import { cardStackTemplate } from "../organisms/card-stack.js";

/**
 * @typedef {object} ProjectDetailProps
 * @property {string} [title]
 * @property {string} [subtitle]
 * @property {string} [description]
 * @property {import("../atoms/button.js").ButtonProps[]} [buttons]
 * @property {import("../molecules/meta-list.js").MetaListProps["items"]} [metaItems] Facts in the side column.
 * @property {import("../organisms/card-stack.js").CardStackProps["cards"]} [cards] Landscape card stack, for example screenshots.
 */

/** @param {ProjectDetailProps} props */
export const projectDetailTemplate = ({ title, subtitle, description, buttons = [], metaItems = [], cards = [] }) =>
    html`<div class="mx-auto max-w-6xl px-6 py-12">
        <div class="flex flex-col gap-10 lg:flex-row lg:gap-16">
            <aside class="shrink-0 lg:w-64">${metaListTemplate({ items: metaItems })}</aside>
            <div class="flex min-w-0 flex-1 flex-col">
                ${
                    title ? html`<h1>${title}</h1>` : ""
                }${subtitle ? html`<h2>${subtitle}</h2>` : ""}${description ? html`<p>${description}</p>` : ""}${
                    buttons.length > 0 ? html`<div class="mb-10">${buttonListTemplate({ buttons })}</div>` : ""
                }${cardStackTemplate({ cards, orientation: "landscape" })}
            </div>
        </div>
    </div>`;

/** Renders a project page with facts on the side, intro, buttons and a screenshot stack. */
export const renderProjectDetail = toRenderer(projectDetailTemplate);
