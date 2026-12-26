import { attr, html, toRenderer } from "../../core/html.js";
import { cx, tw } from "../../core/tw.js";
import { cardTemplate } from "../molecules/card.js";
import { paginationTemplate } from "../molecules/pagination.js";

/** @typedef {import("../molecules/card.js").CardProps} CardProps */

/**
 * @typedef {object} CardGridProps
 * @property {CardProps[]} [cards]
 * @property {number} [pageSize] Cards per page, defaults to 6. A pagination appears below the grid when there are more.
 * @property {string} [className] Extra classes for the grid.
 * @property {boolean} [filterable] Internal: marks each card with `data-tags` for the card filter.
 */

/** @param {CardGridProps} props */
export const cardGridTemplate = ({ cards = [], pageSize = 6, className, filterable = false }) => {
    const paginated = cards.length > pageSize;
    // Cards of other pages are only hidden when scripting is available, without it all cards are shown.
    const pageClasses = paginated && tw`*:data-off-page:hidden noscript:*:data-off-page:flex`;

    const grid = html`<div
        class="${cx(tw`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3`, pageClasses, className)}"
        ${attr("data-card-grid", paginated)}
    >
        ${cards.map((card, index) =>
            cardTemplate({
                ...card,
                attributes: html`${attr("data-tags", filterable && JSON.stringify((card.tags || []).map((tag) => tag.label)))}${attr("data-off-page", index >= pageSize)}`,
            }),
        )}
    </div>`;
    if (!paginated) return grid;

    return html`<liko-card-grid class="block scroll-mt-6" data-page-size="${pageSize}"
        >${grid}${paginationTemplate({ total: Math.ceil(cards.length / pageSize), className: "mt-8 block" })}</liko-card-grid
    >`;
};

/**
 * Renders a responsive grid of cards (1, 2 or 3 columns). With more than `pageSize` cards it is
 * split into pages: all cards are in the HTML, the client script (`liko-card-grid`) switches the page.
 */
export const renderCardGrid = toRenderer(cardGridTemplate);
