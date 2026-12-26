import { renderPostTeaser } from "../../src/components/molecules/post-teaser.js";
import { blogPosts } from "../support/fixtures.js";

export default {
    title: "Molecules/PostTeaser",
    tags: ["autodocs"],
    parameters: { liko: { render: renderPostTeaser } },
    render: (args) => renderPostTeaser(args),
    argTypes: {
        featured: { control: "boolean" },
        heading: { control: "text" },
        text: { control: "text" },
        date: { control: "text" },
        dateTime: { control: "text" },
        imageSrc: { control: "text" },
        imageAlt: { control: "text" },
        buttonLabel: { control: "text" },
        buttonUrl: { control: "text" },
        tags: { control: "object" },
    },
};

export const Default = {
    args: blogPosts[1],
};

export const Featured = {
    args: { ...blogPosts[1], featured: true },
};

export const FeaturedWithoutImage = {
    args: { ...blogPosts[0], featured: true },
};

export const WithoutLink = {
    args: { ...blogPosts[2], buttonUrl: undefined },
};
