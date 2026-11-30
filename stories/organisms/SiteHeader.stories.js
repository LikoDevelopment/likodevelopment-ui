import { expect } from "storybook/test";

import { renderSiteHeader } from "../../src/components/organisms/site-header.js";
import { mount } from "../support/mount.js";

export default {
    title: "Organisms/SiteHeader",
    tags: ["autodocs"],
    parameters: { liko: { render: renderSiteHeader } },
    render: (args) => mount(renderSiteHeader(args)),
    argTypes: {
        logoHref: { control: "text" },
        logoSrc: { control: "text" },
        logoAlt: { control: "text" },
        nav: { control: "object" },
        navLabel: { control: "text" },
        menuLabel: { control: "text" },
    },
};

const nav = [
    { href: "/#about", label: "About", current: true },
    { href: "/#projects", label: "Projects" },
    { href: "/#blog", label: "Blog" },
    { href: "/#principles", label: "Principles" },
];

export const Default = {
    args: {
        logoSrc: "https://placehold.co/286x28/151414/ffffff?text=Liko+Development",
        logoAlt: "Liko Development",
        nav,
    },
    play: async ({ canvasElement }) => {
        const header = /** @type {HTMLElement} */ (canvasElement.querySelector("liko-site-header"));
        // The toggle and the menu are only visible on small screens, so query them
        // directly and click them regardless of the viewport.
        const toggle = /** @type {HTMLButtonElement} */ (header.querySelector("[data-menu-toggle]"));
        const blogLink = /** @type {HTMLAnchorElement} */ (
            [...header.querySelectorAll("nav a")].find((a) => a.textContent === "Blog")
        );

        await expect(header).not.toHaveAttribute("data-open");
        await expect(toggle).toHaveAttribute("aria-expanded", "false");

        toggle.click();
        await expect(header).toHaveAttribute("data-open");
        await expect(toggle).toHaveAttribute("aria-expanded", "true");

        // A clicked menu link closes the menu again. Prevent the real navigation,
        // it would tear down the browser session of the test.
        header.addEventListener("click", (event) => event.preventDefault());
        blogLink.click();
        await expect(header).not.toHaveAttribute("data-open");
        await expect(toggle).toHaveAttribute("aria-expanded", "false");
    },
};
