import { renderBlogOverview } from "../../src/components/organisms/blog-overview.js";
import { blogPosts } from "../support/fixtures.js";

export default {
    title: "Organisms/BlogOverview",
    tags: ["autodocs"],
    parameters: { liko: { render: renderBlogOverview } },
    render: (args) => renderBlogOverview(args),
    argTypes: {
        posts: { control: "object" },
    },
};

export const OnePost = {
    args: { posts: blogPosts.slice(0, 1) },
};

export const OnePostWithImage = {
    args: { posts: blogPosts.slice(1, 2) },
};

export const TwoPosts = {
    args: { posts: [blogPosts[0], blogPosts[2]] },
};

export const ThreePosts = {
    args: { posts: [blogPosts[1], blogPosts[0], blogPosts[2]] },
};
