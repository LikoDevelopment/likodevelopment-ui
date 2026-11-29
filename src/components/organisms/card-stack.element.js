import { define, LikoElement } from "../../core/element.js";
import { stackItemState } from "./card-stack.state.js";

const SWIPE_THRESHOLD = 40;

/**
 * Client behaviour for `renderCardStack()`: buttons, dots, touch swipe and mouse drag.
 *
 * @fires card-change - `detail: { index: number, total: number }`
 */
export class LikoCardStack extends LikoElement {
    #current = 0;

    get items() {
        return /** @type {HTMLElement[]} */ ([...this.querySelectorAll("[data-stack-item]")]);
    }

    get currentIndex() {
        return this.#current;
    }

    /** @param {number} index */
    goTo(index) {
        const total = this.items.length;
        if (index < 0 || index >= total || index === this.#current) return;
        this.#current = index;
        this.#update();
        this.emit("card-change", { index, total });
    }

    goNext() {
        this.goTo(this.#current + 1);
    }

    goPrev() {
        this.goTo(this.#current - 1);
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.addEventListener(
            "click",
            (event) => {
                const target = /** @type {Element} */ (event.target);
                const dot = /** @type {HTMLElement | null} */ (target.closest("[data-stack-dot]"));
                if (dot) this.goTo(Number(dot.dataset.stackDot));
                else if (target.closest("[data-stack-prev]")) this.goPrev();
                else if (target.closest("[data-stack-next]")) this.goNext();
            },
            { signal },
        );

        const container = /** @type {HTMLElement | null} */ (this.querySelector("[data-stack]"));
        if (!container) return;
        let startX = 0;
        let startY = 0;
        let dragging = false;
        /** @param {number} x @param {number} y */
        const start = (x, y) => {
            startX = x;
            startY = y;
            dragging = true;
        };
        /** @param {number} x @param {number} y */
        const end = (x, y) => {
            if (!dragging) return;
            dragging = false;
            const diffX = x - startX;
            const diffY = y - startY;
            // Only a dominant horizontal movement counts as a swipe.
            if (Math.abs(diffX) > SWIPE_THRESHOLD && Math.abs(diffX) > Math.abs(diffY)) {
                if (diffX < 0) this.goNext();
                else this.goPrev();
            }
        };
        const options = { signal, passive: true };
        container.addEventListener("touchstart", (e) => start(e.touches[0].clientX, e.touches[0].clientY), options);
        container.addEventListener(
            "touchend",
            (e) => end(e.changedTouches[0].clientX, e.changedTouches[0].clientY),
            options,
        );
        container.addEventListener(
            "mousedown",
            (e) => {
                e.preventDefault();
                start(e.clientX, e.clientY);
            },
            { signal },
        );
        container.addEventListener("mouseup", (e) => end(e.clientX, e.clientY), { signal });
    }

    #update() {
        const items = this.items;
        const total = items.length;
        items.forEach((item, index) => {
            for (const [property, value] of Object.entries(stackItemState(index, this.#current, total))) {
                item.style.setProperty(property, value);
            }
            item.toggleAttribute("inert", index !== this.#current);
        });
        for (const dot of this.querySelectorAll("[data-stack-dot]")) {
            const active = Number(/** @type {HTMLElement} */ (dot).dataset.stackDot) === this.#current;
            dot.setAttribute("aria-current", active ? "true" : "false");
        }
        this.querySelector("[data-stack-prev]")?.toggleAttribute("disabled", this.#current === 0);
        this.querySelector("[data-stack-next]")?.toggleAttribute("disabled", this.#current === total - 1);
    }
}

define("liko-card-stack", LikoCardStack);
