import { attr, html, toRenderer } from "../../core/html.js";
import { icon } from "../../core/icons.js";
import { tw } from "../../core/tw.js";

/**
 * @typedef {object} PaginationProps
 * @property {number} [total] Number of pages. Nothing is rendered for fewer than two pages.
 * @property {number} [index] Zero-based index of the current page, defaults to the first page.
 * @property {string} [label] Accessible name of the navigation. Defaults to "Pagination".
 * @property {string} [className] Extra classes for the outer element.
 */

const PAGE_BUTTON = tw`slide-hover flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-border bg-background-100 p-0 text-sm font-semibold text-foreground-80 shadow-sm [--slide-hover-bg:var(--color-background-60)] disabled:cursor-default disabled:opacity-35 aria-[current=page]:border-foreground-80 aria-[current=page]:bg-foreground-80 aria-[current=page]:text-white aria-[current=page]:[--slide-hover-bg:var(--color-foreground-100)]`;

/** @param {PaginationProps} props */
export const paginationTemplate = ({ total = 0, index = 0, label = "Pagination", className }) => {
    if (total < 2) return html``;
    const pages = Array.from(
        { length: total },
        (_, page) =>
            html`<button
                type="button"
                class="${PAGE_BUTTON}"
                aria-label="Go to page ${page + 1}"
                aria-current="${page === index ? "page" : "false"}"
                data-page="${page}"
            >
                ${page + 1}
            </button>`,
    );
    return html`<liko-pagination${attr("class", className)}
        ><nav class="flex flex-wrap items-center justify-center gap-1.5 noscript:hidden" aria-label="${label}">
            <button
                type="button"
                class="${PAGE_BUTTON}"
                aria-label="Previous page"
                data-page-prev${attr("disabled", index === 0)}
            >
                ${icon("chevron-left")}
            </button>
            ${pages}
            <button
                type="button"
                class="${PAGE_BUTTON}"
                aria-label="Next page"
                data-page-next${attr("disabled", index === total - 1)}
            >
                ${icon("chevron-right")}
            </button>
        </nav></liko-pagination
    >`;
};

/**
 * Renders page buttons with previous/next. Needs the client script to emit `page-change`,
 * the surrounding component or page then shows the matching content.
 */
export const renderPagination = toRenderer(paginationTemplate);
