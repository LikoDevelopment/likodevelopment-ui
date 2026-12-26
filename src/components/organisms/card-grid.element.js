import { define, LikoElement } from "../../core/element.js";

/**
 * Client behaviour for `renderCardGrid()` with more cards than fit on one page.
 * Only cards without the `hidden` attribute are counted, so a filter can hide cards and call `refresh()`.
 *
 * @fires page-change - `detail: { index: number, total: number }`, when the user or `goTo()` changes the page.
 */
export class LikoCardGrid extends LikoElement {
    /** All cards that are not filtered out, on every page. */
    get cards() {
        return /** @type {HTMLElement[]} */ ([...this.querySelectorAll("[data-card-grid] > :not([hidden])")]);
    }

    get total() {
        return Math.max(1, Math.ceil(this.cards.length / Number(this.dataset.pageSize)));
    }

    get currentIndex() {
        return Number(this.#currentButton?.dataset.page || 0);
    }

    get #currentButton() {
        return /** @type {HTMLElement | null} */ (this.querySelector('[data-page][aria-current="page"]'));
    }

    /** @param {number} index */
    goTo(index) {
        const total = this.total;
        if (index < 0 || index >= total || index === this.currentIndex) return;
        this.#update(index);
        this.emit("page-change", { index, total });
    }

    /** Splits the cards into pages again and shows the first one. Call it after hiding or showing cards. */
    refresh() {
        this.#update(0);
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.addEventListener(
            "click",
            (event) => {
                const target = /** @type {Element} */ (event.target);
                const button = /** @type {HTMLButtonElement | null} */ (target.closest("[data-pagination] button"));
                if (!button) return;
                if (button.dataset.page) this.goTo(Number(button.dataset.page));
                else this.goTo(this.currentIndex + (button.hasAttribute("data-page-next") ? 1 : -1));

                // A disabled button loses the focus, so hand it to the current page.
                if (button.disabled) this.#currentButton?.focus({ preventScroll: true });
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
    #update(index) {
        const total = this.total;
        const pageSize = Number(this.dataset.pageSize);
        this.cards.forEach((card, position) => {
            card.toggleAttribute("data-off-page", Math.floor(position / pageSize) !== index);
        });
        for (const button of this.querySelectorAll("[data-page]")) {
            const page = Number(/** @type {HTMLElement} */ (button).dataset.page);
            button.setAttribute("aria-current", page === index ? "page" : "false");
            button.toggleAttribute("hidden", page >= total);
        }
        this.querySelector("[data-page-prev]")?.toggleAttribute("disabled", index === 0);
        this.querySelector("[data-page-next]")?.toggleAttribute("disabled", index === total - 1);
        this.querySelector("[data-pagination]")?.toggleAttribute("hidden", total === 1);
    }
}

define("liko-card-grid", LikoCardGrid);
