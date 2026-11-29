import { renderCardGrid } from "../../src/components/organisms/card-grid.js";
import { destinationCards } from "../support/fixtures.js";

export default {
    title: "Organisms/CardGrid",
    tags: ["autodocs"],
    parameters: { liko: { render: renderCardGrid } },
    render: (args) => renderCardGrid(args),
    argTypes: {
        cards: { control: "object" },
    },
};

export const Default = {
    args: { cards: destinationCards.slice(0, 3) },
};

export const TwoCards = {
    args: { cards: destinationCards.slice(3, 5) },
};

export const SixCards = {
    args: { cards: destinationCards },
};
