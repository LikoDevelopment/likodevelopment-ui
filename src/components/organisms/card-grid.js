import { attr, html, toRenderer } from "../../core/html.js";
import { icon } from "../../core/icons.js";
import { cx, tw } from "../../core/tw.js";
import { cardTemplate } from "../molecules/card.js";

/** @typedef {import("../molecules/card.js").CardProps} CardProps */

/**
 * @typedef {object} CardGridProps
 * @property {CardProps[]} [cards]
 * @property {number} [pageSize] Cards per page, defaults to 6. A pagination appears below the grid when there are more.
 * @property {string} [className] Extra classes for the grid.
 * @property {boolean} [filterable] Internal: marks each card with `data-tags` for the card filter.
 */

const PAGE_BUTTON = tw`slide-hover flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-border bg-background-100 p-0 text-sm font-semibold text-foreground-80 shadow-sm [--slide-hover-bg:var(--color-background-60)] disabled:cursor-default disabled:opacity-35 aria-[current=page]:border-foreground-80 aria-[current=page]:bg-foreground-80 aria-[current=page]:text-white aria-[current=page]:[--slide-hover-bg:var(--color-foreground-100)]`;

/** @param {number} total Number of pages. */
const paginationTemplate = (total) =>
    html`<nav
        class="mt-8 flex flex-wrap items-center justify-center gap-1.5 noscript:hidden"
        aria-label="Pagination"
        data-pagination
    >
        <button type="button" class="${PAGE_BUTTON}" aria-label="Previous page" data-page-prev disabled>
            ${icon("chevron-left")}
        </button>
        ${Array.from(
            { length: total },
            (_, index) =>
                html`<button
                    type="button"
                    class="${PAGE_BUTTON}"
                    aria-label="Go to page ${index + 1}"
                    aria-current="${index === 0 ? "page" : "false"}"
                    data-page="${index}"
                >
                    ${index + 1}
                </button>`,
        )}
        <button type="button" class="${PAGE_BUTTON}" aria-label="Next page" data-page-next>
            ${icon("chevron-right")}
        </button>
    </nav>`;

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
        >${grid}${paginationTemplate(Math.ceil(cards.length / pageSize))}</liko-card-grid
    >`;
};

/**
 * Renders a responsive grid of cards (1, 2 or 3 columns). With more than `pageSize` cards it is
 * split into pages: all cards are in the HTML, the client script (`liko-card-grid`) switches the page.
 */
export const renderCardGrid = toRenderer(cardGridTemplate);
