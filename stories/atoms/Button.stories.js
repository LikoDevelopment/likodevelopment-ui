import { expect, fn, userEvent, within } from "storybook/test";

import { renderButton } from "../../src/components/atoms/button.js";
import { mount } from "../support/mount.js";

export default {
    title: "Atoms/Button",
    tags: ["autodocs"],
    parameters: { liko: { render: renderButton } },
    render: ({ onClick, ...args }) => mount(renderButton(args), { click: onClick }),
    argTypes: {
        label: { control: "text" },
        primary: { control: "boolean" },
        backgroundColor: { control: "color" },
        size: { control: { type: "select" }, options: ["small", "medium", "large"] },
        href: { control: "text" },
        target: { control: "text" },
    },
    args: { onClick: fn() },
};

export const Primary = {
    args: { primary: true, label: "Button" },
    play: async ({ args, canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole("button", { name: "Button" }));
        await expect(args.onClick).toHaveBeenCalledOnce();
    },
};

export const Secondary = { args: { label: "Button" } };

export const Large = { args: { size: "large", label: "Button" } };

export const Small = { args: { size: "small", label: "Button" } };

export const AsLink = { args: { primary: true, label: "Go to Example", href: "https://example.com" } };

export const AsLinkNewTab = {
    args: { label: "Open in New Tab", href: "https://example.com", target: "_blank" },
    play: async ({ canvasElement }) => {
        const link = within(canvasElement).getByRole("link", { name: "Open in New Tab" });
        await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    },
};
