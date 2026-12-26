import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { renderCardFilter } from "../../src/components/organisms/card-filter.js";
import { destinationCards, manyDestinationCards } from "../support/fixtures.js";
import { mount } from "../support/mount.js";

export default {
    title: "Organisms/CardFilter",
    tags: ["autodocs"],
    parameters: { liko: { render: renderCardFilter } },
    render: ({ onCardFilterChange, ...args }) =>
        mount(renderCardFilter(args), { "card-filter-change": onCardFilterChange }),
    argTypes: {
        filterLabel: { control: "text" },
        cards: { control: "object" },
        pageSize: { control: { type: "number", min: 1 } },
        mobilePageSize: { control: { type: "number", min: 1 } },
    },
    args: { onCardFilterChange: fn() },
};

export const Default = {
    args: {
        filterLabel: "Filter by:",
        cards: destinationCards,
    },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);
        const headings = () => canvas.queryAllByRole("heading", { level: 3 }).map((h) => h.textContent);
        await expect(headings()).toHaveLength(6);

        await userEvent.click(canvas.getByRole("button", { name: "Beach" }));
        await waitFor(() => expect(headings()).toEqual(["Ocean Breeze"]));

        await userEvent.click(canvas.getByRole("button", { name: "Urban" }));
        await waitFor(() => expect(headings()).toEqual(["Ocean Breeze", "City Lights"]));
        await expect(args.onCardFilterChange.mock.lastCall[0].detail).toEqual({
            activeTags: ["Beach", "Urban"],
            visible: 2,
        });

        // Deselecting everything shows all cards again.
        await userEvent.click(canvas.getByRole("button", { name: "Beach" }));
        await userEvent.click(canvas.getByRole("button", { name: "Urban" }));
        await waitFor(() => expect(headings()).toHaveLength(6));
    },
};

export const Paginated = {
    args: {
        filterLabel: "Filter by:",
        cards: manyDestinationCards,
    },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);
        const headings = () => canvas.queryAllByRole("heading", { level: 3 }).map((h) => h.textContent);
        const pages = () => canvas.queryAllByRole("button", { name: /^Go to page/ });
        await expect(headings()).toHaveLength(6);
        await expect(pages()).toHaveLength(3);
        await userEvent.click(canvas.getByRole("button", { name: "Go to page 3" }));

        // Matches come from all pages, and the result starts at its first page.
        await userEvent.click(canvas.getByRole("button", { name: "Nature" }));
        await expect(args.onCardFilterChange.mock.lastCall[0].detail).toEqual({ activeTags: ["Nature"], visible: 7 });
        await expect(headings()).toHaveLength(6);
        await expect(pages()).toHaveLength(2);
        await userEvent.click(canvas.getByRole("button", { name: "Next page" }));
        await expect(headings()).toEqual(["Mountain Retreat III"]);

        // Six or fewer matches need no pagination.
        await userEvent.click(canvas.getByRole("button", { name: "Nature" }));
        await userEvent.click(canvas.getByRole("button", { name: "Beach" }));
        await expect(headings()).toEqual(["Ocean Breeze", "Ocean Breeze II", "Ocean Breeze III"]);
        await expect(canvas.queryByRole("navigation", { name: "Pagination" })).toBeNull();

        await userEvent.click(canvas.getByRole("button", { name: "Beach" }));
        await expect(headings()).toHaveLength(6);
        await expect(pages()).toHaveLength(3);
    },
};

export const ShowMoreOnMobile = {
    args: Paginated.args,
    globals: { viewport: { value: "mobile1" } },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);
        const headings = () => canvas.queryAllByRole("heading", { level: 3 }).map((h) => h.textContent);
        await expect(headings()).toHaveLength(3);
        await userEvent.click(canvas.getByRole("button", { name: "Show more" }));
        await expect(headings()).toHaveLength(6);

        // Matches come from all cards, and the result starts with its first three.
        await userEvent.click(canvas.getByRole("button", { name: "Nature" }));
        await expect(args.onCardFilterChange.mock.lastCall[0].detail).toEqual({ activeTags: ["Nature"], visible: 7 });
        await expect(headings()).toEqual(["Mountain Retreat", "Forest Walk", "Lake Serenity"]);
        await userEvent.click(canvas.getByRole("button", { name: "Show more" }));
        await expect(headings()).toHaveLength(6);

        // Three or fewer matches need no button.
        await userEvent.click(canvas.getByRole("button", { name: "Nature" }));
        await userEvent.click(canvas.getByRole("button", { name: "Beach" }));
        await expect(headings()).toEqual(["Ocean Breeze", "Ocean Breeze II", "Ocean Breeze III"]);
        await expect(canvas.queryByRole("button", { name: "Show more" })).toBeNull();
    },
};
