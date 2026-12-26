import { html, toRenderer } from "../../core/html.js";
import { filterBarTemplate } from "../molecules/filter-bar.js";
import { cardGridTemplate } from "./card-grid.js";

/** @typedef {import("../molecules/card.js").CardProps} CardProps */

/**
 * @typedef {object} CardFilterProps
 * @property {string} [filterLabel]
 * @property {CardProps[]} [cards] The filter tags are collected from the cards' tags.
 */

/**
 * Sorted, unique tag labels of all cards.
 * @param {CardProps[]} cards
 */
export const collectTags = (cards) =>
    [...new Set(cards.flatMap((card) => (card.tags || []).map((tag) => tag.label)))].sort();

/** @param {CardFilterProps} props */
export const cardFilterTemplate = ({ filterLabel, cards = [] }) =>
    html`<liko-card-filter class="block"
        >${filterBarTemplate({ label: filterLabel, tags: collectTags(cards) })}${cardGridTemplate({ cards, className: "mt-6", filterable: true })}</liko-card-filter
    >`;

/**
 * Renders a filter bar above a card grid. All cards are in the HTML, the client script hides the ones
 * that match none of the selected tags and splits more than 6 matching cards into pages.
 */
export const renderCardFilter = toRenderer(cardFilterTemplate);
