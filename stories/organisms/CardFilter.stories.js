import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { renderCardFilter } from "../../src/components/organisms/card-filter.js";
import { destinationCards } from "../support/fixtures.js";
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
