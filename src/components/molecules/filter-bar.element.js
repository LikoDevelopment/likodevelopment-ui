import { define, LikoElement } from "../../core/element.js";
import "../atoms/tag.element.js";

/**
 * Client behaviour for `renderFilterBar()`.
 *
 * @fires filter-change - `detail: { activeTags: string[] }`, after every toggle.
 */
export class LikoFilterBar extends LikoElement {
    /** Labels of all currently pressed tags, in display order. */
    get activeTags() {
        return [...this.querySelectorAll("liko-tag")]
            .filter((tag) => tag.querySelector('button[aria-pressed="true"]'))
            .map((tag) => /** @type {HTMLElement} */ (tag).dataset.label || "");
    }

    /** @param {AbortSignal} signal */
    setup(signal) {
        this.addEventListener(
            "toggle",
            (event) => {
                if (event.target === this) return;
                event.stopPropagation();
                this.emit("filter-change", { activeTags: this.activeTags });
            },
            { signal },
        );
    }
}

define("liko-filter-bar", LikoFilterBar);
