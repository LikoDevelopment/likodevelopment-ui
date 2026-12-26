import { html, toRenderer } from "../../core/html.js";
import { postTeaserTemplate } from "../molecules/post-teaser.js";

/** @typedef {import("../molecules/post-teaser.js").PostProps} PostProps */

/**
 * @typedef {object} BlogOverviewProps
 * @property {PostProps[]} [posts] Newest first. The first post is featured, the others follow as compact rows.
 */

/** @param {BlogOverviewProps} props */
export const blogOverviewTemplate = ({ posts = [] }) => {
    if (posts.length === 0) return html``;
    const [latest, ...older] = posts;
    return html`<div>
        ${postTeaserTemplate({ ...latest, featured: true })}${
            older.length > 0
                ? html`<div class="mt-6 border-t border-border">${older.map((post) => postTeaserTemplate(post))}</div>`
                : ""
        }
    </div>`;
};

/**
 * Renders a blog overview for a small number of posts, where a card grid would leave empty columns:
 * the latest post as a large teaser across the full width, older posts as rows below it.
 */
export const renderBlogOverview = toRenderer(blogOverviewTemplate);
