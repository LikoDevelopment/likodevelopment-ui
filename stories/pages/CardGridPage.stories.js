import { expect, fn, userEvent, within } from "storybook/test";

import { renderCardGridPage } from "../../src/components/pages/card-grid-page.js";
import { destinationCards } from "../support/fixtures.js";
import { mount } from "../support/mount.js";

export default {
    title: "Pages/CardGridPage",
    tags: ["autodocs"],
    parameters: { liko: { render: renderCardGridPage }, layout: "fullscreen" },
    render: ({ onButtonClick, ...args }) => mount(renderCardGridPage(args), { "click:page-button": onButtonClick }),
    argTypes: {
        title: { control: "text" },
        subtitle: { control: "text" },
        description: { control: "text" },
        buttonLabel: { control: "text" },
        buttonUrl: { control: "text" },
        cards: { control: "object" },
        pageSize: { control: { type: "number", min: 1 } },
        mobilePageSize: { control: { type: "number", min: 1 } },
    },
    args: { onButtonClick: fn() },
};

export const Default = {
    args: {
        title: "Our Destinations",
        subtitle: "Handpicked experiences for you",
        description:
            "Browse our curated collection of unique travel destinations. Each one has been carefully selected to offer you an unforgettable experience.",
        buttonLabel: "Get Started",
        cards: destinationCards.slice(0, 3),
    },
    play: async ({ args, canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole("button", { name: "Get Started" }));
        await expect(args.onButtonClick).toHaveBeenCalledOnce();
    },
};
