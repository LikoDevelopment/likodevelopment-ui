import { html, toRenderer } from "../../core/html.js";
import { flipCardTemplate } from "../molecules/flip-card.js";

/**
 * @typedef {object} FlipCardGridProps
 * @property {string} [heading] Centered heading above the grid.
 * @property {{ heading: string, text: string }[]} [cards]
 */

/** @param {FlipCardGridProps} props */
export const flipCardGridTemplate = ({ heading, cards = [] }) =>
    cards.length === 0
        ? html``
        : html`<div class="flex flex-col gap-6">
              ${heading ? html`<span class="block text-center text-2xl font-semibold text-text">${heading}</span>` : ""}
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  ${cards.map((card) => flipCardTemplate({ ...card, className: "h-60 md:h-80" }))}
              </div>
          </div>`;

/** Renders flip cards in a grid: 1 column on mobile, 2 on small and 4 on large screens. */
export const renderFlipCardGrid = toRenderer(flipCardGridTemplate);
