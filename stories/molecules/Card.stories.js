import { expect, fn, userEvent, within } from "storybook/test";

import { renderCard } from "../../src/components/molecules/card.js";
import { mount } from "../support/mount.js";

export default {
    title: "Molecules/Card",
    tags: ["autodocs"],
    parameters: { liko: { render: renderCard } },
    render: ({ onButtonClick, ...args }) => mount(renderCard(args), { "click:card-button": onButtonClick }),
    argTypes: {
        heading: { control: "text" },
        text: { control: "text" },
        imageSrc: { control: "text" },
        imageAlt: { control: "text" },
        buttonLabel: { control: "text" },
        buttonUrl: { control: "text" },
        tags: { control: "object" },
    },
    args: { onButtonClick: fn() },
};

export const Default = {
    args: {
        heading: "Card Heading",
        text: "This is some descriptive text that goes below the heading to provide more details about the card content.",
        imageSrc: "https://placehold.co/600x400",
        imageAlt: "Placeholder image",
    },
};

export const WithoutImage = {
    args: {
        heading: "Card Heading",
        text: "This is a card without an image, showing only the heading and text content.",
    },
};

export const HeadingOnly = {
    args: {
        heading: "Card Heading",
        imageSrc: "https://placehold.co/600x400",
        imageAlt: "Placeholder image",
    },
};

export const WithButton = {
    args: {
        heading: "Card Heading",
        text: "This card has an action button at the bottom.",
        imageSrc: "https://placehold.co/600x400",
        imageAlt: "Placeholder image",
        buttonLabel: "Learn More",
    },
    play: async ({ args, canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole("button", { name: "Learn More" }));
        await expect(args.onButtonClick).toHaveBeenCalledOnce();
    },
};

export const WithLink = {
    args: {
        heading: "Card Heading",
        text: "The button of this card is a link.",
        buttonLabel: "Read more",
        buttonUrl: "https://example.com",
    },
};

export const WithTags = {
    args: {
        heading: "Card Heading",
        text: "This card displays tags between the image and the content.",
        imageSrc: "https://placehold.co/600x400",
        imageAlt: "Placeholder image",
        tags: [{ label: "Nature" }, { label: "Adventure" }],
    },
};

export const WithTagsAndButton = {
    args: {
        heading: "Card Heading",
        text: "A fully featured card with image, tags, and a button.",
        imageSrc: "https://placehold.co/600x400",
        imageAlt: "Placeholder image",
        buttonLabel: "Learn More",
        tags: [{ label: "Featured" }, { label: "New" }, { label: "Popular" }],
    },
};
