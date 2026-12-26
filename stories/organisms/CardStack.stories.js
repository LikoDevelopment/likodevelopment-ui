import { expect, fn, userEvent, within } from "storybook/test";

import { renderCardStack } from "../../src/components/organisms/card-stack.js";
import { portraitStackCards } from "../support/fixtures.js";
import { mount } from "../support/mount.js";

export default {
    title: "Organisms/CardStack",
    tags: ["autodocs"],
    parameters: { liko: { render: renderCardStack } },
    render: ({ onCardChange, ...args }) => mount(renderCardStack(args), { "card-change": onCardChange }),
    argTypes: {
        cards: { control: "object" },
        orientation: { control: "select", options: ["portrait", "landscape"] },
    },
    args: { onCardChange: fn() },
};

export const Default = {
    args: { cards: portraitStackCards },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);
        const prev = canvas.getByRole("button", { name: "Previous card" });
        const next = canvas.getByRole("button", { name: "Next card" });
        await expect(prev).toBeDisabled();

        await userEvent.click(next);
        await expect(args.onCardChange.mock.lastCall[0].detail).toEqual({ index: 1, total: 5 });
        await expect(canvas.getByRole("button", { name: "Go to card 2" })).toHaveAttribute("aria-current", "true");
        await expect(prev).toBeEnabled();

        await userEvent.click(canvas.getByRole("button", { name: "Go to card 5" }));
        await expect(next).toBeDisabled();
        await expect(args.onCardChange).toHaveBeenCalledTimes(2);
    },
};

export const ImageOnly = {
    args: {
        cards: [
            { imageSrc: "https://placehold.co/400x530/4a564b/ffffff?text=1", imageAlt: "Card one" },
            { imageSrc: "https://placehold.co/400x530/627663/ffffff?text=2", imageAlt: "Card two" },
            { imageSrc: "https://placehold.co/400x530/7d937e/ffffff?text=3", imageAlt: "Card three" },
        ],
    },
};

export const Landscape = {
    args: {
        orientation: "landscape",
        cards: [
            {
                imageSrc: "https://placehold.co/700x530/4a564b/ffffff?text=Mountains",
                imageAlt: "Mountain landscape",
                caption: "Escape to the serene mountains",
            },
            {
                imageSrc: "https://placehold.co/700x530/627663/ffffff?text=Ocean",
                imageAlt: "Ocean view",
                caption: "Relax by the coast with golden sunsets",
            },
            {
                imageSrc: "https://placehold.co/700x530/7d937e/ffffff?text=Forest",
                imageAlt: "Forest path",
                caption: "Discover hidden trails through ancient forests",
            },
            {
                imageSrc: "https://placehold.co/700x530/322f2f/ffffff?text=City",
                imageAlt: "City skyline",
            },
        ],
    },
};

export const TextOnly = {
    args: {
        orientation: "landscape",
        cards: [
            {
                textTitle: "AI Itineraries",
                text: "Personalised itineraries powered by AI — your perfect trip, planned in seconds.",
            },
            {
                textTitle: "Live Guides",
                text: "Live local guides connecting you with authentic experiences in real time.",
            },
            {
                textTitle: "Eco Scores",
                text: "Sustainable travel scores helping you make eco-conscious choices effortlessly.",
            },
            {
                textTitle: "AR Previews",
                text: "Augmented reality previews — explore destinations before you even pack your bags.",
            },
        ],
    },
};

export const TwoCards = {
    args: {
        cards: [
            {
                imageSrc: "https://placehold.co/400x530/95b196/ffffff?text=Front",
                imageAlt: "Front card",
                caption: "This is the front card",
            },
            {
                imageSrc: "https://placehold.co/400x530/322f2f/ffffff?text=Back",
                imageAlt: "Back card",
                caption: "This is the back card",
            },
        ],
    },
};

export const SingleCard = {
    args: { cards: portraitStackCards.slice(0, 1) },
};
