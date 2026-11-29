import { renderFlipCardGrid } from "../../src/components/organisms/flip-card-grid.js";
import { featureFlipCards, processFlipCards } from "../support/fixtures.js";

export default {
    title: "Organisms/FlipCardGrid",
    tags: ["autodocs"],
    parameters: { liko: { render: renderFlipCardGrid } },
    render: (args) => renderFlipCardGrid(args),
    argTypes: {
        heading: { control: "text" },
        cards: { control: "object" },
    },
};

export const Default = {
    args: { heading: "Our Process", cards: processFlipCards },
};

export const WithoutHeading = {
    args: {
        cards: [
            { heading: "Plan", text: "Define the scope, timeline, and key milestones for the upcoming sprint." },
            {
                heading: "Build",
                text: "Implement features according to the plan, with daily stand-ups to track progress.",
            },
            { heading: "Test", text: "Run automated and manual tests to ensure quality and catch regressions early." },
            {
                heading: "Ship",
                text: "Deploy to production with confidence after thorough review and stakeholder sign-off.",
            },
        ],
    },
};

export const TwoCards = {
    args: { heading: "Key Features", cards: featureFlipCards.slice(0, 2) },
};
