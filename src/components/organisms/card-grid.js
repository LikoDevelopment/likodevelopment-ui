import { attr, html, toRenderer } from "../../core/html.js";
import { cx, tw } from "../../core/tw.js";
import { buttonTemplate } from "../atoms/button.js";
import { cardTemplate } from "../molecules/card.js";
import { paginationTemplate } from "../molecules/pagination.js";

/** @typedef {import("../molecules/card.js").CardProps} CardProps */

/**
 * @typedef {object} CardGridProps
 * @property {CardProps[]} [cards]
 * @property {number} [pageSize] Cards per page, defaults to 6. A pagination appears below the grid when there are more.
 * @property {number} [mobilePageSize] Cards shown at first on phones, and added by each "Show more". Defaults to 3.
 * @property {string} [className] Extra classes for the grid.
 * @property {boolean} [filterable] Internal: marks each card with `data-tags` for the card filter.
 */

/**
 * A page needs at least one card, anything else falls back to the default.
 * @param {number | undefined} size
 * @param {number} fallback
 */
const validSize = (size, fallback) => (size && size >= 1 ? Math.floor(size) : fallback);

/** @param {CardGridProps} props */
export const cardGridTemplate = ({ cards = [], className, filterable = false, ...sizes }) => {
    const pageSize = validSize(sizes.pageSize, 6);
    const mobilePageSize = validSize(sizes.mobilePageSize, 3);
    const paginated = cards.length > pageSize;
    const collapsed = cards.length > mobilePageSize;
    const interactive = paginated || collapsed;
    // Phones (one column) only use "Show more", larger screens only the pagination. The cards carry the state
    // of both and CSS picks the right one. Without scripting all cards are shown.
    const stateClasses =
        interactive &&
        tw`max-sm:*:data-collapsed:hidden sm:*:data-off-page:hidden noscript:*:data-collapsed:flex noscript:*:data-off-page:flex`;

    const grid = html`<div
        class="${cx(tw`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3`, stateClasses, className)}"
        ${attr("data-card-grid", interactive)}
    >
        ${cards.map((card, index) =>
            cardTemplate({
                ...card,
                attributes: html`${attr("data-tags", filterable && JSON.stringify((card.tags || []).map((tag) => tag.label)))}${attr("data-off-page", index >= pageSize)}${attr("data-collapsed", index >= mobilePageSize)}`,
            }),
        )}
    </div>`;
    if (!interactive) return grid;

    const showMore = collapsed
        ? html`<div class="mt-8 flex justify-center sm:hidden noscript:hidden" data-show-more>
              ${buttonTemplate({ label: "Show more", action: "show-more" })}
          </div>`
        : "";
    return html`<liko-card-grid
        class="block scroll-mt-6"
        data-page-size="${pageSize}"
        data-mobile-page-size="${mobilePageSize}"
        >${grid}${showMore}${paginationTemplate({ total: Math.ceil(cards.length / pageSize), className: "mt-8 max-sm:hidden" })}</liko-card-grid
    >`;
};

/**
 * Renders a responsive grid of cards (1, 2 or 3 columns). With more than `pageSize` cards it is split into
 * pages. On phones a "Show more" button reveals `mobilePageSize` cards at a time instead of the pagination.
 * All cards are in the HTML, the client script (`liko-card-grid`) adds the behaviour.
 */
export const renderCardGrid = toRenderer(cardGridTemplate);
