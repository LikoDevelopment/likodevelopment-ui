import { define, LikoElement } from "../../core/element.js";

/**
 * Client behaviour for toggleable tags rendered by `renderTag({ toggleable: true })`.
 *
 * @fires toggle - `detail: { label: string, active: boolean }`
 */
export class LikoTag extends LikoElement {
    get button() {
        return /** @type {HTMLButtonElement | null} */ (this.querySelector("button[aria-pressed]"));
    }

    get label() {
        return this.dataset.label || this.button?.textContent?.trim() || "";
    }

    get active() {
        return this.button?.getAttribute("aria-pressed") === "true";
    }

    set active(value) {
        this.button?.setAttribute("aria-pressed", value ? "true" : "false");
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.button?.addEventListener(
            "click",
            () => {
                this.active = !this.active;
                this.emit("toggle", { label: this.label, active: this.active });
            },
            { signal },
        );
    }
}

define("liko-tag", LikoTag);
