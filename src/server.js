/**
 * Server entry: pure render functions that return HTML strings.
 * Safe to import in Node, SSGs (Astro, Eleventy, ...), edge runtimes and the browser.
 * Nothing in here touches the DOM.
 */

// Atoms
export { renderButton } from "./components/atoms/button.js";
export { renderFlipCard } from "./components/molecules/flip-card.js";
export { renderStackCard } from "./components/molecules/stack-card.js";
export { renderTag } from "./components/atoms/tag.js";

// Molecules
export { renderButtonList } from "./components/molecules/button-list.js";
export { renderCard } from "./components/molecules/card.js";
export { renderFilterBar } from "./components/molecules/filter-bar.js";
export { renderMetaList } from "./components/molecules/meta-list.js";
export { renderPagination } from "./components/molecules/pagination.js";
export { renderPostTeaser } from "./components/molecules/post-teaser.js";

// Organisms
export { renderBlogOverview } from "./components/organisms/blog-overview.js";
export { renderCardFilter } from "./components/organisms/card-filter.js";
export { renderCardGrid } from "./components/organisms/card-grid.js";
export { renderCardStack } from "./components/organisms/card-stack.js";
export { renderFlipCardGrid } from "./components/organisms/flip-card-grid.js";
export { renderScrollTop } from "./components/organisms/scroll-top.js";
export { renderSiteFooter } from "./components/organisms/site-footer.js";
export { renderSiteHeader } from "./components/organisms/site-header.js";

// Pages
export { renderCardGridPage } from "./components/pages/card-grid-page.js";
export { renderHomePage } from "./components/pages/home-page.js";
export { renderProjectDetail } from "./components/pages/project-detail.js";

// Helpers for writing your own templates in the same style
export { attr, escapeHtml, html, raw, safeUrl, SafeHtml, styles } from "./core/html.js";
