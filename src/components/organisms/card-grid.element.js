import { define, LikoElement } from "../../core/element.js";
import "../molecules/pagination.element.js";

/**
 * Client behaviour for `renderCardGrid()` with more cards than fit on one page: shows the cards of the
 * page selected in the pagination, whose `page-change` event bubbles through this element.
 * Only cards without the `hidden` attribute are counted, so a filter can hide cards and call `refresh()`.
 */
export class LikoCardGrid extends LikoElement {
    /** All cards that are not filtered out, on every page. */
    get cards() {
        return /** @type {HTMLElement[]} */ ([...this.querySelectorAll("[data-card-grid] > :not([hidden])")]);
    }

    /** Splits the cards into pages again and shows the first one. Call it after hiding or showing cards. */
    refresh() {
        this.#showPage(0);
        /** @type {import("../molecules/pagination.element.js").LikoPagination | null} */ (
            this.querySelector("liko-pagination")
        )?.reset(Math.ceil(this.cards.length / Number(this.dataset.pageSize)));
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.addEventListener(
            "page-change",
            (event) => {
                this.#showPage(/** @type {CustomEvent<{ index: number }>} */ (event).detail.index);
                // The pagination sits below the cards: bring the start of the new page into view.
                if (this.getBoundingClientRect().top < 0) {
                    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
                    this.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" });
                }
            },
            { signal },
        );
    }

    /** @param {number} index */
    #showPage(index) {
        const pageSize = Number(this.dataset.pageSize);
        this.cards.forEach((card, position) => {
            card.toggleAttribute("data-off-page", Math.floor(position / pageSize) !== index);
        });
    }
}

define("liko-card-grid", LikoCardGrid);
