import { attr, html, toRenderer } from "../../core/html.js";
import { cx, tw } from "../../core/tw.js";
import { cardTemplate } from "../molecules/card.js";

/** @typedef {import("../molecules/card.js").CardProps} CardProps */

/**
 * @typedef {object} CardGridProps
 * @property {CardProps[]} [cards]
 * @property {string} [className] Extra classes for the grid.
 * @property {boolean} [filterable] Internal: marks each card with `data-tags` for the card filter.
 */

/** @param {CardGridProps} props */
export const cardGridTemplate = ({ cards = [], className, filterable = false }) =>
    html`<div class="${cx(tw`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3`, className)}">
        ${cards.map((card) =>
            cardTemplate({
                ...card,
                attributes: filterable
                    ? attr("data-tags", JSON.stringify((card.tags || []).map((tag) => tag.label)))
                    : undefined,
            }),
        )}
    </div>`;

/** Renders a responsive grid of cards (1, 2 or 3 columns). */
export const renderCardGrid = toRenderer(cardGridTemplate);
