import { expect } from "storybook/test";

import { renderScrollTop } from "../../src/components/organisms/scroll-top.js";
import { mount } from "../support/mount.js";

export default {
    title: "Organisms/ScrollTop",
    tags: ["autodocs"],
    parameters: { liko: { render: renderScrollTop } },
    render: (args) => mount(renderScrollTop(args)),
    argTypes: {
        label: { control: "text" },
    },
};

export const Default = {
    args: { label: "Back to top" },
    play: async ({ canvasElement }) => {
        // Hidden until the page is scrolled a full viewport. The button is
        // `visibility: hidden` in that state, so query the DOM directly.
        const button = canvasElement.querySelector("[data-scroll-top]");
        await expect(button).not.toHaveAttribute("data-visible");
    },
};
