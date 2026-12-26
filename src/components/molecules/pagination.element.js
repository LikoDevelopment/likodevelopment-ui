import { define, LikoElement } from "../../core/element.js";

/**
 * Client behaviour for `renderPagination()`. It only tracks the current page,
 * showing the content of that page is up to the listener of the event.
 *
 * @fires page-change - `detail: { index: number, total: number }`
 */
export class LikoPagination extends LikoElement {
    /** Number of pages that are currently available. */
    get total() {
        return this.querySelectorAll("[data-page]:not([hidden])").length;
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
        if (!Number.isInteger(index) || index < 0 || index >= total || index === this.currentIndex) return;
        this.#update(index, total);
        this.emit("page-change", { index, total });
    }

    /**
     * Limits the pagination to the first `total` rendered pages and returns to the first one, without an event.
     * It is hidden when there is only one page.
     * @param {number} total
     */
    reset(total) {
        this.#update(0, total);
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.addEventListener(
            "click",
            (event) => {
                const target = /** @type {Element} */ (event.target);
                const button = target.closest("button");
                if (!button) return;
                if (button.hasAttribute("data-page")) this.goTo(Number(button.dataset.page));
                else if (button.hasAttribute("data-page-prev")) this.goTo(this.currentIndex - 1);
                else if (button.hasAttribute("data-page-next")) this.goTo(this.currentIndex + 1);
                // A disabled button loses the focus, so hand it to the current page.
                if (button.disabled) this.#currentButton?.focus({ preventScroll: true });
            },
            { signal },
        );
    }

    /** @param {number} index @param {number} total */
    #update(index, total) {
        for (const button of this.querySelectorAll("[data-page]")) {
            const page = Number(/** @type {HTMLElement} */ (button).dataset.page);
            button.setAttribute("aria-current", page === index ? "page" : "false");
            button.toggleAttribute("hidden", page >= total);
        }
        this.querySelector("[data-page-prev]")?.toggleAttribute("disabled", index === 0);
        this.querySelector("[data-page-next]")?.toggleAttribute("disabled", index >= total - 1);
        this.toggleAttribute("hidden", total < 2);
    }
}

define("liko-pagination", LikoPagination);
