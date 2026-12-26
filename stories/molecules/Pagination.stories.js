import { expect, fn, userEvent, within } from "storybook/test";

import { renderPagination } from "../../src/components/molecules/pagination.js";
import { mount } from "../support/mount.js";

export default {
    title: "Molecules/Pagination",
    tags: ["autodocs"],
    parameters: { liko: { render: renderPagination } },
    render: ({ onPageChange, ...args }) => mount(renderPagination(args), { "page-change": onPageChange }),
    argTypes: {
        total: { control: { type: "number", min: 0 } },
        index: { control: { type: "number", min: 0 } },
        label: { control: "text" },
    },
    args: { onPageChange: fn() },
};

export const Default = {
    args: { total: 3 },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);
        const prev = canvas.getByRole("button", { name: "Previous page" });
        const next = canvas.getByRole("button", { name: "Next page" });
        await expect(prev).toBeDisabled();

        await userEvent.click(next);
        await expect(args.onPageChange.mock.lastCall[0].detail).toEqual({ index: 1, total: 3 });
        await expect(canvas.getByRole("button", { name: "Go to page 2" })).toHaveAttribute("aria-current", "page");
        await expect(prev).toBeEnabled();

        // The last page disables "next", the focus moves on to the current page.
        await userEvent.click(next);
        await expect(next).toBeDisabled();
        await expect(canvas.getByRole("button", { name: "Go to page 3" })).toHaveFocus();
        await expect(args.onPageChange).toHaveBeenCalledTimes(2);

        // Invalid pages are ignored.
        canvasElement.querySelector("liko-pagination").goTo(NaN);
        await expect(canvas.getByRole("button", { name: "Go to page 3" })).toHaveAttribute("aria-current", "page");
        await expect(args.onPageChange).toHaveBeenCalledTimes(2);
    },
};

export const LastPage = {
    args: { total: 5, index: 4 },
};
