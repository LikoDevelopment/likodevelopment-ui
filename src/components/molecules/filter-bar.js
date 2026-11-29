import { html, toRenderer } from "../../core/html.js";
import { tagTemplate } from "../atoms/tag.js";

/**
 * @typedef {object} FilterBarProps
 * @property {string} [label] Text in front of the tags, also used as the accessible name of the group.
 * @property {string[]} [tags] All available tags.
 * @property {string[]} [activeTags] Tags that start out selected.
 */

/** @param {FilterBarProps} props */
export const filterBarTemplate = ({ label, tags = [], activeTags = [] }) =>
    html`<liko-filter-bar
        ><div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            ${label ? html`<span class="text-base font-semibold" aria-hidden="true">${label}</span>` : ""}
            <div class="flex flex-wrap items-center gap-2" role="group" aria-label="${label || "Filter"}">
                ${tags.map((tag) =>
                    tagTemplate({ label: tag, toggleable: true, active: activeTags.includes(tag), className: "flex" }),
                )}
            </div>
        </div></liko-filter-bar
    >`;

/** Renders a row of toggleable tags. Needs the client script to emit `filter-change`. */
export const renderFilterBar = toRenderer(filterBarTemplate);
