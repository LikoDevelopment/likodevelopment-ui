import { expect, fn, userEvent, within } from "storybook/test";

import { renderCardGrid } from "../../src/components/organisms/card-grid.js";
import { destinationCards, manyDestinationCards } from "../support/fixtures.js";
import { mount } from "../support/mount.js";

export default {
    title: "Organisms/CardGrid",
    tags: ["autodocs"],
    parameters: { liko: { render: renderCardGrid } },
    render: ({ onPageChange, ...args }) => mount(renderCardGrid(args), { "page-change": onPageChange }),
    argTypes: {
        cards: { control: "object" },
        pageSize: { control: "number" },
    },
    args: { onPageChange: fn() },
};

export const Default = {
    args: { cards: destinationCards.slice(0, 3) },
};

export const TwoCards = {
    args: { cards: destinationCards.slice(3, 5) },
};

export const SixCards = {
    args: { cards: destinationCards },
};

export const Paginated = {
    args: { cards: manyDestinationCards },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);
        const headings = () => canvas.queryAllByRole("heading", { level: 3 }).map((h) => h.textContent);
        const prev = canvas.getByRole("button", { name: "Previous page" });
        const next = canvas.getByRole("button", { name: "Next page" });
        await expect(headings()).toHaveLength(6);
        await expect(prev).toBeDisabled();

        await userEvent.click(next);
        await expect(headings()[0]).toBe("Mountain Retreat II");
        await expect(args.onPageChange.mock.lastCall[0].detail).toEqual({ index: 1, total: 3 });
        await expect(canvas.getByRole("button", { name: "Go to page 2" })).toHaveAttribute("aria-current", "page");
        await expect(prev).toBeEnabled();

        // The last page disables "next", the focus moves on to the current page.
        await userEvent.click(next);
        await expect(headings()).toEqual(["Mountain Retreat III", "Ocean Breeze III"]);
        await expect(next).toBeDisabled();
        await expect(canvas.getByRole("button", { name: "Go to page 3" })).toHaveFocus();

        await userEvent.click(canvas.getByRole("button", { name: "Go to page 1" }));
        await expect(headings()[0]).toBe("Mountain Retreat");
        await expect(args.onPageChange).toHaveBeenCalledTimes(3);
    },
};
