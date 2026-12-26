import { define, LikoElement } from "../../core/element.js";
import "../molecules/pagination.element.js";

/**
 * Client behaviour for `renderCardGrid()` with more cards than are shown at first: the pagination switches
 * the page (its `page-change` event bubbles through this element), "Show more" reveals further cards on phones.
 * Both states are kept on the cards, CSS applies the one that belongs to the screen size.
 * Only cards without the `hidden` attribute are counted, so a filter can hide cards and call `refresh()`.
 *
 * @fires show-more - `detail: { visible: number, total: number }`, `total` counts the cards that are not filtered out.
 */
export class LikoCardGrid extends LikoElement {
    /** All cards that are not filtered out, on every page. */
    get cards() {
        return /** @type {HTMLElement[]} */ ([...this.querySelectorAll("[data-card-grid] > :not([hidden])")]);
    }

    get #step() {
        return Number(this.dataset.mobilePageSize);
    }

    /** Reveals the next cards on phones. */
    showMore() {
        const cards = this.cards;
        const shown = cards.filter((card) => !card.hasAttribute("data-collapsed")).length;
        const next = cards[shown];
        if (!next) return;
        const visible = Math.min(shown + this.#step, cards.length);
        this.#expand(visible);
        // The button moves down or disappears: continue at the first new card, also for screen readers.
        next.tabIndex = -1;
        next.addEventListener("blur", () => next.removeAttribute("tabindex"), { once: true });
        next.focus({ preventScroll: true });
        this.emit("show-more", { visible, total: cards.length });
    }

    /** Splits the cards into pages again and shows the first one. Call it after hiding or showing cards. */
    refresh() {
        this.#showPage(0);
        this.#expand(this.#step);
        /** @type {import("../molecules/pagination.element.js").LikoPagination | null} */ (
            this.querySelector("liko-pagination")
        )?.reset(Math.ceil(this.cards.length / Number(this.dataset.pageSize)));
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.querySelector("[data-show-more] button")?.addEventListener("click", () => this.showMore(), { signal });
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

    /** @param {number} count Number of cards shown on phones. */
    #expand(count) {
        const cards = this.cards;
        cards.forEach((card, position) => card.toggleAttribute("data-collapsed", position >= count));
        this.querySelector("[data-show-more]")?.toggleAttribute("hidden", count >= cards.length);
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
