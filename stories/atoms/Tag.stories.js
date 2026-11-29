import { expect, fn, userEvent, within } from "storybook/test";

import { renderTag } from "../../src/components/atoms/tag.js";
import { mount } from "../support/mount.js";

export default {
    title: "Atoms/Tag",
    tags: ["autodocs"],
    parameters: { liko: { render: renderTag } },
    render: ({ onToggle, ...args }) => mount(renderTag(args), { toggle: onToggle }),
    argTypes: {
        label: { control: "text" },
        toggleable: { control: "boolean" },
        active: { control: "boolean" },
    },
    args: { onToggle: fn() },
};

export const Default = { args: { label: "Tag" } };

export const Active = { args: { label: "Active Tag", active: true } };

export const Toggleable = {
    args: { label: "Clickable Tag", toggleable: true },
    play: async ({ args, canvasElement }) => {
        const button = within(canvasElement).getByRole("button", { name: "Clickable Tag" });
        await expect(button).toHaveAttribute("aria-pressed", "false");
        await userEvent.click(button);
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(args.onToggle).toHaveBeenCalledOnce();
        await expect(args.onToggle.mock.calls[0][0].detail).toEqual({ label: "Clickable Tag", active: true });
    },
};

export const ToggleableActive = { args: { label: "Active Tag", toggleable: true, active: true } };
