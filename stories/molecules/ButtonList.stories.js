import { expect, fn, userEvent, within } from "storybook/test";

import { renderButtonList } from "../../src/components/molecules/button-list.js";
import { mount } from "../support/mount.js";

export default {
    title: "Molecules/ButtonList",
    tags: ["autodocs"],
    parameters: { liko: { render: renderButtonList } },
    render: ({ onClick, ...args }) => mount(renderButtonList(args), { click: onClick }),
    argTypes: {
        buttons: { control: "object" },
    },
    args: { onClick: fn() },
};

export const PrimaryAndSecondary = {
    args: {
        buttons: [{ label: "Get Started", primary: true }, { label: "Learn More" }],
    },
    play: async ({ args, canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole("button", { name: "Learn More" }));
        await expect(args.onClick).toHaveBeenCalledOnce();
    },
};

export const MultiplePrimary = {
    args: {
        buttons: [
            { label: "Accept", primary: true },
            { label: "Decline", primary: true },
        ],
    },
};

export const AllSecondary = {
    args: {
        buttons: [{ label: "Overview" }, { label: "Details" }, { label: "Contact" }],
    },
};

export const SingleButton = {
    args: {
        buttons: [{ label: "Visit Project", primary: true, size: "large" }],
    },
};

export const WithLinks = {
    args: {
        buttons: [
            { label: "Steam", primary: true, href: "https://store.steampowered.com", target: "_blank" },
            { label: "Press kit", href: "/press" },
        ],
    },
};
