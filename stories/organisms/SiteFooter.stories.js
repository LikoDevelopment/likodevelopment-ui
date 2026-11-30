import { expect, waitFor, within } from "storybook/test";

import { renderSiteFooter } from "../../src/components/organisms/site-footer.js";
import { mount } from "../support/mount.js";

export default {
    title: "Organisms/SiteFooter",
    tags: ["autodocs"],
    parameters: { liko: { render: renderSiteFooter } },
    render: (args) => mount(renderSiteFooter(args)),
    argTypes: {
        contactHeading: { control: "text" },
        email: { control: "text" },
        socials: { control: "object" },
        copyright: { control: "text" },
        animated: { control: "boolean" },
    },
};

export const Default = {
    args: {
        contactHeading: "Get in touch",
        email: "info@likodevelopment.com",
        socials: [
            {
                label: "Liko Development on LinkedIn",
                href: "https://www.linkedin.com/in/linus-kohler",
                icon: "linkedin",
            },
        ],
        copyright: "© 2026 Liko Development",
        animated: true,
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("link", { name: "info@likodevelopment.com" })).toHaveAttribute(
            "href",
            "mailto:info@likodevelopment.com",
        );
        await expect(canvas.getByRole("link", { name: "Liko Development on LinkedIn" })).toHaveAttribute(
            "rel",
            "noopener noreferrer",
        );
        const footer = /** @type {HTMLElement} */ (canvasElement.querySelector("liko-site-footer"));
        await waitFor(() => expect(footer).toHaveAttribute("data-played"));
    },
};

export const Static = {
    args: { ...Default.args, animated: false },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector("liko-site-footer")).toBeNull();
        await expect(canvasElement.querySelector(".signal-wave")).toBeNull();
    },
};

export const CopyrightOnly = {
    args: { copyright: "© 2026 Liko Development" },
};
