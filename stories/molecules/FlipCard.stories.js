import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { renderFlipCard } from "../../src/components/molecules/flip-card.js";
import { mount } from "../support/mount.js";

export default {
    title: "Molecules/FlipCard",
    tags: ["autodocs"],
    parameters: { liko: { render: renderFlipCard } },
    render: ({ onFlip, ...args }) => {
        const root = mount(renderFlipCard(args), { flip: onFlip });
        root.style.width = "250px";
        root.style.height = "250px";
        return root;
    },
    argTypes: {
        heading: { control: "text" },
        text: { control: "text" },
        flipped: { control: "boolean" },
    },
    args: { onFlip: fn() },
};

export const Default = {
    args: {
        heading: "Research",
        text: "We begin by understanding your goals, audience, and market landscape to lay a solid foundation.",
    },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);
        const card = /** @type {HTMLElement} */ (canvasElement.querySelector("liko-flip-card"));
        await userEvent.click(canvas.getByRole("button", { name: "Show details" }));
        await expect(card).toHaveAttribute("data-flipped");
        await expect(args.onFlip).toHaveBeenCalledOnce();
        // The back side is now reachable, the front side is not.
        await waitFor(() => expect(canvas.getByRole("button", { name: "Go back" })).toHaveFocus());
        await expect(canvas.getByRole("button", { name: "Show details" }).closest("[inert]")).not.toBeNull();
        await userEvent.click(canvas.getByRole("button", { name: "Go back" }));
        await expect(card).not.toHaveAttribute("data-flipped");
    },
};

export const Flipped = {
    args: {
        heading: "Research",
        text: "We begin by understanding your goals, audience, and market landscape to lay a solid foundation.",
        flipped: true,
    },
};
