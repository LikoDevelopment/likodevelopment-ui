import { define, LikoElement } from "../../core/element.js";
import "../molecules/filter-bar.element.js";
import "./card-grid.element.js";

/**
 * Client behaviour for `renderCardFilter()`: shows only cards that have at least one selected tag,
 * or all cards when nothing is selected. The filter covers all cards, also those that are on
 * other pages or behind "Show more", and the grid starts again at the first matching cards.
 *
 * @fires card-filter-change - `detail: { activeTags: string[], visible: number }`, `visible` counts the matching cards on all pages.
 */
export class LikoCardFilter extends LikoElement {
    /** @param {AbortSignal} signal */
    setup(signal) {
        this.addEventListener(
            "filter-change",
            (event) => {
                const { activeTags } = /** @type {CustomEvent<{ activeTags: string[] }>} */ (event).detail;
                this.apply(activeTags);
            },
            { signal },
        );
    }

    /** @param {string[]} activeTags */
    apply(activeTags) {
        let visible = 0;
        for (const card of this.querySelectorAll("[data-tags]")) {
            /** @type {string[]} */
            const tags = JSON.parse(/** @type {HTMLElement} */ (card).dataset.tags || "[]");
            const show = activeTags.length === 0 || tags.some((tag) => activeTags.includes(tag));
            card.toggleAttribute("hidden", !show);
            if (show) visible++;
        }
        /** @type {import("./card-grid.element.js").LikoCardGrid | null} */ (
            this.querySelector("liko-card-grid")
        )?.refresh();
        this.emit("card-filter-change", { activeTags, visible });
    }
}

define("liko-card-filter", LikoCardFilter);
