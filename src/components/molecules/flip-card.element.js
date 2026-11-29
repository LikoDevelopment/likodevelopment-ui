import { define, LikoElement } from "../../core/element.js";

/**
 * Client behaviour for `renderFlipCard()`. The rotation itself is pure CSS on `data-flipped`,
 * this element toggles the attribute and keeps the hidden side out of the tab order.
 *
 * @fires flip - `detail: { flipped: boolean }`
 */
export class LikoFlipCard extends LikoElement {
    static observedAttributes = ["data-flipped"];

    get flipped() {
        return this.hasAttribute("data-flipped");
    }

    set flipped(value) {
        this.toggleAttribute("data-flipped", Boolean(value));
    }

    attributeChangedCallback() {
        this.#syncFaces();
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.addEventListener(
            "click",
            (event) => {
                const target = /** @type {Element} */ (event.target);
                if (!target.closest("[data-flip]")) return;
                this.flipped = !this.flipped;
                const visible = this.querySelector(`[data-face="${this.flipped ? "back" : "front"}"] [data-flip]`);
                /** @type {HTMLElement | null} */ (visible)?.focus();
                this.emit("flip", { flipped: this.flipped });
            },
            { signal },
        );
    }

    #syncFaces() {
        const front = this.querySelector('[data-face="front"]');
        const back = this.querySelector('[data-face="back"]');
        front?.toggleAttribute("inert", this.flipped);
        back?.toggleAttribute("inert", !this.flipped);
    }
}

define("liko-flip-card", LikoFlipCard);
