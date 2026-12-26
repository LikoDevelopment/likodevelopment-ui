import { html, toRenderer } from "../../core/html.js";
import { buttonTemplate } from "../atoms/button.js";
import { cardGridTemplate } from "../organisms/card-grid.js";

/** @typedef {import("../molecules/card.js").CardProps} CardProps */

/**
 * @typedef {object} CardGridPageProps
 * @property {string} [title]
 * @property {string} [subtitle]
 * @property {string} [description]
 * @property {string} [buttonLabel] Defaults to "Get Started".
 * @property {string} [buttonUrl] Makes the call-to-action a link. Without it the button has `data-action="page-button"`.
 * @property {CardProps[]} [cards]
 * @property {number} [pageSize] Cards per page, see `renderCardGrid()`.
 * @property {number} [mobilePageSize] Cards shown at first on phones, see `renderCardGrid()`.
 */

/** @param {CardGridPageProps} props */
export const cardGridPageTemplate = ({
    title,
    subtitle,
    description,
    buttonLabel = "Get Started",
    buttonUrl,
    cards = [],
    pageSize,
    mobilePageSize,
}) =>
    html`<div class="mx-auto max-w-6xl px-6 py-12">
        ${title ? html`<h1>${title}</h1>` : ""}${subtitle ? html`<h2>${subtitle}</h2>` : ""}${
            description ? html`<p>${description}</p>` : ""
        }
        <div class="mb-10">
            ${buttonTemplate({ label: buttonLabel, primary: true, size: "large", href: buttonUrl, action: buttonUrl ? null : "page-button" })}
        </div>
        ${cardGridTemplate({ cards, pageSize, mobilePageSize })}
    </div>`;

/** Renders a page with an intro, a call-to-action and a card grid. */
export const renderCardGridPage = toRenderer(cardGridPageTemplate);
