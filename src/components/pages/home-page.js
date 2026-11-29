import { html, toRenderer } from "../../core/html.js";
import { cardFilterTemplate } from "../organisms/card-filter.js";
import { cardStackTemplate } from "../organisms/card-stack.js";
import { flipCardGridTemplate } from "../organisms/flip-card-grid.js";

/**
 * @typedef {object} HomePageProps
 * @property {string} [title]
 * @property {string} [subtitle]
 * @property {string} [description]
 * @property {string} [description2] Second intro paragraph.
 * @property {import("../organisms/card-stack.js").CardStackProps["cards"]} [stackCards] Card stack next to the intro.
 * @property {string} [filterHeading]
 * @property {string} [filterLabel]
 * @property {import("../molecules/card.js").CardProps[]} [filterCards] Cards of the filterable grid.
 * @property {string} [bottomHeading]
 * @property {string} [bottomDescription]
 * @property {import("../organisms/flip-card-grid.js").FlipCardGridProps["cards"]} [flipCards]
 */

/** @param {HomePageProps} props */
export const homePageTemplate = ({
    title,
    subtitle,
    description,
    description2,
    stackCards = [],
    filterHeading,
    filterLabel,
    filterCards = [],
    bottomHeading,
    bottomDescription,
    flipCards = [],
}) => {
    const hero = html`<div class="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div class="flex-1">
            ${title ? html`<h1>${title}</h1>` : ""}${
                subtitle ? html`<h2>${subtitle}</h2>` : ""
            }${description ? html`<p>${description}</p>` : ""}${description2 ? html`<p>${description2}</p>` : ""}
        </div>
        ${
            stackCards.length > 0
                ? html`<div class="w-full flex-1">${cardStackTemplate({ cards: stackCards })}</div>`
                : ""
        }
    </div>`;

    const filter =
        filterCards.length > 0
            ? html`<section class="mt-16 xl:mt-24">
                  ${filterHeading ? html`<h2>${filterHeading}</h2>` : ""}${cardFilterTemplate({ filterLabel, cards: filterCards })}
              </section>`
            : "";

    const bottom =
        bottomHeading || flipCards.length > 0
            ? html`<section class="mt-16 xl:mt-24">
                  ${bottomHeading ? html`<h2>${bottomHeading}</h2>` : ""}${
                      bottomDescription ? html`<p>${bottomDescription}</p>` : ""
                  }${flipCardGridTemplate({ cards: flipCards })}
              </section>`
            : "";

    return html`<div class="mx-auto max-w-6xl px-6 py-12">${hero}${filter}${bottom}</div>`;
};

/** Renders the home page: intro with card stack, filterable cards and a flip card grid. */
export const renderHomePage = toRenderer(homePageTemplate);
