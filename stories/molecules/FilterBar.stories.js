import { expect, fn, userEvent, within } from "storybook/test";

import { renderFilterBar } from "../../src/components/molecules/filter-bar.js";
import { mount } from "../support/mount.js";

export default {
    title: "Molecules/FilterBar",
    tags: ["autodocs"],
    parameters: { liko: { render: renderFilterBar } },
    render: ({ onFilterChange, ...args }) => mount(renderFilterBar(args), { "filter-change": onFilterChange }),
    argTypes: {
        label: { control: "text" },
        tags: { control: "object" },
        activeTags: { control: "object" },
    },
    args: { onFilterChange: fn() },
};

export const Default = {
    args: {
        label: "Filter by:",
        tags: ["Nature", "Beach", "Adventure", "Urban", "Relaxation"],
    },
    play: async ({ args, canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Beach" }));
        await userEvent.click(canvas.getByRole("button", { name: "Urban" }));
        await expect(args.onFilterChange).toHaveBeenCalledTimes(2);
        await expect(args.onFilterChange.mock.lastCall[0].detail).toEqual({ activeTags: ["Beach", "Urban"] });
    },
};

export const WithActiveTags = {
    args: {
        label: "Filter by:",
        tags: ["Nature", "Beach", "Adventure", "Urban", "Relaxation"],
        activeTags: ["Nature", "Adventure"],
    },
};

export const WithoutLabel = {
    args: {
        tags: ["Nature", "Beach", "Adventure", "Urban", "Relaxation"],
    },
};
